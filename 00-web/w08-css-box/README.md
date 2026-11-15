# W08. 박스 모델

> 📅 과정 8일차 · [109일 목차](../../README.md)

> 🤖 **AI 사용**: 🔴 따라 치기·실습 과제는 **AI 없이** · 🟡 막히면 "정답 코드 말고 **힌트만** 줘"로 묻기 · 🟢 도전 과제는 AI를 써도 돼요. 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 내 것이에요 ([왜?](../../00-web/w01-start/README.md#ai를-쓰는-규칙))

> 웹 화면의 모든 요소는 **보이지 않는 상자**예요. 디자인 도구 Figma에서 화면을 사각형 프레임으로 쌓아 만드는 것과 비슷해요. (Figma는 22일차 F01부터 본격적으로 배워요.)
> 오늘은 이 상자의 네 겹 — 내용, 안쪽 여백, 테두리, 바깥 여백 — 을 다뤄서 MY SHOP **상품 카드**에 숨 쉴 공간을 만들어 줍니다.

> ✍️ **오늘의 약속**: 코드는 복사하지 말고 **직접 쳐 보세요.** 오타가 나고 그걸 고치는 과정이 공부입니다.
> 막히면 `examples/` 폴더의 완성본과 **한 줄씩** 비교해 보세요.

## 오늘의 목표
- [ ] 상자의 네 겹(content·padding·border·margin)을 말하고, 각각을 CSS로 정할 수 있다.
- [ ] `box-sizing: border-box` 를 쓰는 이유를 설명하고, DevTools 박스 그림으로 실제 크기를 확인할 수 있다.
- [ ] `max-width` 와 `margin: 0 auto` 로 영역을 화면 가운데에 둘 수 있다.

## 오늘 쓰는 말 (용어 사전)
| 용어 | 쉬운 뜻 |
|---|---|
| 박스 모델 (Box model) | 모든 요소를 "내용 + 안쪽 여백 + 테두리 + 바깥 여백" 네 겹 상자로 보는 규칙 |
| content (콘텐츠, 내용 영역) | 글자·그림이 실제로 들어가는 가장 안쪽 영역 |
| padding (패딩, 안쪽 여백) | 내용과 테두리 사이 공간. **배경색이 칠해져요** |
| border (보더, 테두리) | 상자의 선. 두께·모양·색을 정해요 |
| margin (마진, 바깥 여백) | 테두리 바깥, 다른 상자와의 거리. **배경색이 칠해지지 않아요(투명)** |
| `width` / `height` | 너비 / 높이 |
| `max-width` (맥스 위스) | "최대 이만큼까지만 넓어져" |
| 축약형 (Shorthand, 쇼트핸드) | 여러 줄을 한 줄로 줄여 쓰는 방법. `margin-top`·`margin-right`… → `margin` |
| `box-sizing` (박스 사이징) | `width` 가 상자의 **어디까지**를 뜻하는지 정하는 속성 |
| margin 상쇄 (Margin collapsing) | 위아래로 붙은 두 바깥 여백이 더해지지 않고 **큰 쪽 하나만** 남는 현상 |
| `*` (별표, 전체 선택자) | "모든 요소" |
| `::before` / `::after` (가상 요소) | 요소 앞·뒤에 CSS로 만들어 붙이는 보이지 않는 조각. 지금은 "이것도 상자다" 정도만 알면 돼요 |
| `auto` (오토) | "브라우저가 알아서 계산해" |

---

## 준비하기

0. 오늘 자료는 강의 자료 폴더의 `00-web/w08-css-box/` 안에 있어요. `examples/`(완성본), `exercises/`(실습 파일)를 수업 중에 씁니다.
1. 바탕화면(또는 수업 폴더)에 `web-w08` 폴더를 새로 만듭니다.
2. `web-w08` 안에 `images` 폴더를 만들고, 강의 자료의 `docs/shared/images/` 에서 `shirt.jpg`, `sneakers.jpg` 두 장을 복사해 넣습니다. (`00-web/w08-css-box/examples/images/` 에 있는 것을 복사해도 같아요.)
3. VS Code 메뉴 **File → Open Folder…** 로 `web-w08` 폴더를 엽니다.
4. 왼쪽 탐색기에서 **새 파일** 아이콘을 눌러 `index.html`, `style.css` 두 파일을 만듭니다.

```
web-w08/
├─ index.html
├─ style.css
└─ images/
   ├─ shirt.jpg
   └─ sneakers.jpg
```

5. `index.html` 을 직접 쳐 주세요. 먼저 `<head>` 까지입니다. (W07에서 배운 웹 폰트 줄이 들어 있어요.)

```html
<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>W08 박스 모델</title>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;700&display=swap">
  <link rel="stylesheet" href="style.css">
</head>
```

`</head>` 아래에 이어서 칩니다.

```html
<body>
  <header class="header">
    <h1>MY SHOP</h1>
  </header>

  <main class="page">
    <ul class="product-list">
```

`<ul class="product-list">` 바로 아래에 이어서 첫 번째 상품 카드를 칩니다.

```html
      <li class="product-card">
        <img class="product-image" src="images/shirt.jpg" alt="린넨 셔츠">
        <div class="product-info">
          <span class="product-category">상의</span>
          <h2 class="product-name">린넨 셔츠</h2>
          <p class="product-price">39,000원</p>
        </div>
      </li>
```

`</li>` 바로 아래에 이어서 두 번째 카드를 칩니다. (첫 번째 카드를 복사하지 말고 직접 쳐 보세요. 이름·그림·가격이 달라요.)

```html
      <li class="product-card">
        <img class="product-image" src="images/sneakers.jpg" alt="캔버스 스니커즈">
        <div class="product-info">
          <span class="product-category">신발</span>
          <h2 class="product-name">캔버스 스니커즈</h2>
          <p class="product-price">59,000원</p>
        </div>
      </li>
```

두 번째 카드의 `</li>` 바로 아래에 이어서 닫는 태그를 칩니다.

```html
    </ul>
  </main>
</body>
</html>
```

6. `style.css` 에는 지난 시간(W07)에 배운 글자 스타일을 먼저 쳐 둡니다.

```css
body {
  font-family: 'Noto Sans KR', sans-serif;
  color: #111827;
  background-color: #f3f4f6;
}
```

이어서 아래에 칩니다.

```css
.header h1 {
  font-size: 1.5rem;
  text-align: center;
}

.product-price {
  font-weight: 700;
  color: #2563eb;
}
```

7. `index.html` 에서 마우스 오른쪽 버튼 → **Open with Live Server** 로 엽니다. 큰 그림 두 장과 글자가 세로로 쭉 이어져 보여요. 아직 "카드" 같지 않죠? 오늘 상자를 다듬어 카드로 만듭니다.

> 💡 `product-list`, `product-card`, `product-image`, `product-info` … 는 JavaScript·React 단원의 MY SHOP에서도 그대로 쓰는 클래스 이름이에요.

---

> 🔴 여기부터 실습 과제까지 **따라 치기는 AI 없이** · 막히면 🟡 "정답 말고 **힌트만** 줘"

## 1. 상자의 네 겹

### 개념 이해
Figma 프레임에도 **안쪽 여백(Padding)** 과 **선(Stroke)** 을 줄 수 있어요(Figma는 22일차 F01부터 본격적으로 배워요). CSS의 모든 요소는 이런 상자를 네 겹으로 가지고 있어요.

```
┌───────────────── margin (바깥 여백, 투명) ─────────────────┐
│  ┌────────────── border (테두리) ──────────────┐           │
│  │  ┌─────────── padding (안쪽 여백) ───────┐   │           │
│  │  │                                      │   │           │
│  │  │        content (내용: 글자·그림)       │   │           │
│  │  │                                      │   │           │
│  │  └──────────────────────────────────────┘   │           │
│  └─────────────────────────────────────────────┘           │
└────────────────────────────────────────────────────────────┘
```

| 겹 | CSS 속성 | Figma에서 비슷한 것 | 배경색이 칠해지나? |
|---|---|---|---|
| content | `width`, `height` | 프레임 안의 내용 | 예 |
| padding | `padding` | Auto layout의 **Padding** | 예 |
| border | `border` | **Stroke** | 테두리 색으로 |
| margin | `margin` | (딱 맞는 것 없음 — 다른 레이어와 떨어진 거리) | 아니요(투명) |

### ✍️ 따라 치기 — Step 1. 내용 영역 width
`style.css` 맨 아래에 이어서 칩니다. (앞으로 따로 말이 없으면 `style.css` 맨 아래에 이어서 칩니다.)

```css
.product-card {
  width: 240px;
  background-color: #fff;
}

.product-image {
  width: 100%;
}
```

### 🔍 결과 확인
- 상품마다 **너비 240px의 하얀 카드**가 생겨요.
- 그림이 카드 너비에 딱 맞게 줄어들어요(240 × 180). `100%` 는 **부모(카드)** 너비의 100%라서요.
- 그런데 글자가 카드 왼쪽 끝에 딱 붙어 답답하죠? 다음 Step에서 고쳐요.

### 한 줄씩 뜯어보기
| 코드 | 뜻 |
|---|---|
| `width: 240px;` | **내용 영역**의 너비를 240px로 |
| `background-color: #fff;` | 하얀 배경 (W07) |
| `.product-image { width: 100%; }` | 그림을 부모 너비만큼. 높이는 원래 비율대로 따라와요 |

### 🔧 바꿔보기
- Step 1의 `.product-card { }` 안 `width: 240px;` 아래에 `height: 100px;` 을 추가해 보세요. 하얀 배경은 100px에서 끝나는데 그림과 글자는 **상자 밖으로 삐져나와**, 아래 카드와 겹쳐 보여요. 내용보다 상자를 작게 만들면 이렇게 넘쳐요(넘친 것을 다루는 법은 W09에서). 확인했으면 그 줄을 지워 두세요. 카드처럼 내용이 바뀌는 상자는 **높이를 정하지 않는 게** 보통이에요.

### ✍️ 따라 치기 — Step 2. 안쪽 여백 padding
`style.css` 맨 아래에 이어서 칩니다.

```css
.product-info {
  padding: 16px;
}
```

### 🔍 결과 확인
`상의`, `린넨 셔츠`, `39,000원` 이 하얀 카드 배경의 가장자리에서 **16px씩 안쪽으로** 들어와요. 이제 좀 카드 같아요.

### 한 줄씩 뜯어보기
| 코드 | 뜻 |
|---|---|
| `padding: 16px;` | 위·오른쪽·아래·왼쪽 **네 방향 모두** 안쪽 여백 16px |

> 💡 Figma Auto layout에서 Padding을 16으로 준 것과 같아요. 이 과정에서 간격은 `4 · 8 · 16 · 24px` 네 가지를 주로 써요. 나중에 Figma 단원에서 `space/xs·sm·md·lg` 라는 이름으로 다시 만나요.

### ✍️ 따라 치기 — Step 3. 테두리 border
`style.css` 맨 아래에 이어서 칩니다.

```css
.product-category {
  font-size: 0.75rem;
  color: #2563eb;
  border: 1px solid #2563eb;
}
```

### 🔍 결과 확인
`상의`, `신발` 이 작은 파란 글자가 되고 **파란 선**으로 둘러싸여요. 그런데 선이 글자에 너무 딱 붙어 있죠? Step 5에서 안쪽 여백을 줄 거예요.

### 한 줄씩 뜯어보기
| 코드 | 뜻 |
|---|---|
| `border:` | 테두리. **두께 모양 색** 세 가지를 띄어쓰기로 한 번에 |
| `1px` | 두께 |
| `solid` | 모양: 실선. `dashed`(점선 — 짧은 선), `dotted`(점) 도 있어요 |
| `#2563eb` | 색 |

### 💥 일부러 틀려 보기
Step 3의 `border: 1px solid #2563eb;` 에서 `solid` 를 지워 `border: 1px #2563eb;` 로 만들고 저장해 보세요.
- **테두리가 사라져요.** 오류 메시지는 없어요.
- 이유: 테두리 **모양**의 기본값이 `none`(없음)이라서, 모양을 안 쓰면 선이 그려지지 않아요. 두께와 색을 줘도 소용없어요.
- **F12 → Elements** 에서 `<span class="product-category">` 를 클릭하고 **Styles** 탭을 보세요. `border: 1px #2563eb;` 줄은 문법은 맞아서 그대로 보이지만, 화면에는 선이 없어요. "문법은 맞는데 화면이 안 바뀐다"면 **빠진 값**이 없는지 보세요.

확인했으면 `solid` 를 다시 넣어 두세요.

### ✍️ 따라 치기 — Step 4. 바깥 여백 margin
`style.css` 맨 아래에 이어서 칩니다.

```css
.product-name {
  font-size: 1rem;
  margin-top: 8px;
  margin-bottom: 4px;
}
```

### 🔍 결과 확인
`린넨 셔츠` 제목이 작아지고(16px), 위쪽 `상의` 와의 거리가 가까워져요. `<h2>` 는 원래 위아래에 **큰 바깥 여백**을 가지고 있었는데, 그걸 8px·4px로 바꾼 거예요.
그런데 제목과 가격 사이는 아직 넓어요. `<p>`(가격)도 기본 바깥 여백을 가지고 있기 때문이에요. Step 5에서 없앱니다.

### 한 줄씩 뜯어보기
| 코드 | 뜻 |
|---|---|
| `margin-top: 8px;` | 위쪽 바깥 여백 8px |
| `margin-bottom: 4px;` | 아래쪽 바깥 여백 4px |

> 💡 `<h1>`, `<h2>`, `<p>`, `<ul>`, `<body>` 같은 요소는 **브라우저가 미리 넣어 둔 margin**이 있어요. 시안과 간격이 다르면 먼저 이 기본 여백을 의심하세요.

### 🔍 DevTools로 상자 그림 보기
글자만 보고는 여백이 어디서 왔는지 알기 어려워요. 브라우저에게 직접 물어봐요.
1. `린넨 셔츠` 제목 위에서 마우스 오른쪽 버튼 → **검사(Inspect)** 를 누르면 **Elements** 패널이 열리고 `<h2 class="product-name">` 이 선택돼요.
2. 오른쪽 **Styles** 탭에서 아래로 내려 보면 네 겹 상자 그림(**Box Model**)이 있어요. 안 보이면 Styles 탭 위쪽의 **Show sidebar** 버튼을 누르세요. (창 너비나 Chrome 버전에 따라 **Computed** 탭 맨 위에 보이기도 해요.)
3. 상자 그림의 **margin**(가장 바깥) 칸에 마우스를 올리면, 실제 화면에서 그 여백 부분이 색으로 칠해져 보여요. margin 칸에 위 `8`, 아래 `4` 가 보이면 성공!
4. 가장 안쪽에 있는 `너비 × 높이` 숫자가 **내용 영역의 실제 크기**예요.

> 💡 박스 그림의 숫자를 더블클릭하면 값을 바로 바꿔 볼 수 있어요. 여기서 바꾼 건 **저장되지 않아요.** 마음에 드는 값을 찾으면 `style.css` 에 옮겨 적으세요.

---

## 2. 줄여 쓰기와 시계 방향

### 개념 이해
`margin`, `padding` 은 값을 몇 개 주느냐에 따라 뜻이 달라져요. **위에서 시작해 시계 방향**으로 돈다고 기억하세요.

```
        ① 위
   ④ 왼쪽   ② 오른쪽
        ③ 아래
```

| 쓴 값 | 뜻 | 예 |
|---|---|---|
| 1개 | 네 방향 모두 | `padding: 16px;` |
| 2개 | 위아래 / 좌우 | `padding: 4px 8px;` → 위아래 4, 좌우 8 |
| 3개 | 위 / 좌우 / 아래 | `margin: 8px 0 4px;` → 위 8, 좌우 0, 아래 4 |
| 4개 | 위 / 오른쪽 / 아래 / 왼쪽 | `margin: 8px 0 4px 0;` |

> `0` 은 단위를 붙이지 않아도 돼요(0px = 0rem = 0).

### ✍️ 따라 치기 — Step 5. 줄여 쓰기
세 군데를 고치고, 하나를 새로 칩니다.

① **Step 4의 `.product-name { }`** 안 `margin-top`, `margin-bottom` 두 줄을 지우고 한 줄로 바꿉니다.

```css
.product-name {
  font-size: 1rem;
  margin: 8px 0 4px;  /* ← 두 줄을 이 한 줄로 */
}
```

② **Step 3의 `.product-category { }`** 안 맨 끝(`border` 줄 아래)에 한 줄 추가합니다.

```css
  border: 1px solid #2563eb;
  padding: 4px 8px;  /* ← 새로 추가 */
}
```

③ **준비하기에서 친 `.product-price { }`** 안 맨 끝(`color` 줄 아래)에 한 줄 추가합니다.

```css
  color: #2563eb;
  margin: 0;  /* ← 새로 추가 */
}
```

④ `style.css` 맨 아래에 이어서 칩니다.

```css
.product-list {
  margin: 0;
  padding: 0;
  list-style: none;
}
```

### 🤔 예상해 보기
저장하기 전에 생각해 보세요. ① 제목 위아래 간격은 Step 4와 비교해 바뀔까요? ② `상의` 태그는 어떻게 보일까요? ③ 카드 왼쪽 위치는 어떻게 될까요?

<details>
<summary>정답 보기</summary>

1. **그대로예요.** `margin: 8px 0 4px;` 은 `margin-top: 8px; margin-bottom: 4px;`(좌우 0)와 같은 뜻이니까요. 대신 가격이 제목 바로 아래(4px)로 붙어요 — 가격의 기본 margin을 0으로 없앴기 때문이에요.
2. 파란 선 안쪽 좌우에 여유가 생겨 **작은 태그(칩)** 처럼 보여요.
3. 카드가 **왼쪽으로 붙어요.** `<ul>` 이 기본으로 가지고 있던 왼쪽 padding(목록 들여쓰기)을 0으로 없앴거든요. 목록 앞 점(•)도 `list-style: none;` 으로 없어졌어요.
</details>

### 한 줄씩 뜯어보기
| 코드 | 뜻 |
|---|---|
| `margin: 8px 0 4px;` | 값 3개: 위 8 / 좌우 0 / 아래 4 |
| `padding: 4px 8px;` | 값 2개: 위아래 4 / 좌우 8 |
| `margin: 0;` | 네 방향 바깥 여백 모두 없애기 |
| `list-style: none;` | 목록 앞 점(•) 없애기 |

> 💡 `<span>` 처럼 글자 사이에 끼는 요소(인라인 요소)는 위아래 padding을 줘도 **위아래 줄을 밀어내지 않아요.** 왜 그런지, 어떻게 바꾸는지는 다음 시간(W09) `display` 에서 배워요.

### 🔧 바꿔보기
- Step 5 ②의 `padding: 4px 8px;` 를 `padding: 4px 8px 4px 16px;` 로 바꿔 보세요. 값 4개 → 위 4 / 오른쪽 8 / 아래 4 / **왼쪽 16**. 태그 글자 왼쪽에만 여유가 더 생겨요. 확인했으면 되돌려 두세요.

---

## 3. box-sizing — width는 어디까지일까?

### 개념 이해
CSS의 기본 규칙(`content-box`)에서 `width: 240px` 은 **내용 영역만** 240px이에요. padding과 border는 그 **바깥에 더해져요.**

| 규칙 | `width: 240px` + border 좌우 1px씩 | 화면에 보이는 카드 너비 |
|---|---|---|
| `content-box` (기본값) | 내용 240 + 1 + 1 | **242px** — 시안보다 커져요 |
| `border-box` | 테두리까지 다 합쳐 240 (내용이 238로 줄어듦) | **240px** — 시안 그대로 |

Figma에서 카드 W를 240으로 그렸다면, 개발자도 "240"이라고 쓰면 240이 나와야 편하겠죠? 그래서 요즘은 거의 모든 사이트가 **`border-box` 를 전체에 걸어 두고** 시작해요.

> 💡 Figma 공식 도움말에 따르면 Figma는 레이어 크기(W, H)에 **선(Stroke) 두께를 넣지 않아요.** (Auto layout 프레임에서는 설정에 따라 선을 크기 계산에 넣을 수 있어요.) CSS의 border는 **실제 자리를 차지**하니, 시안을 옮길 때 선 두께를 꼭 생각하세요.

### ✍️ 따라 치기 — Step 6. box-sizing: border-box
먼저 **Step 1의 `.product-card { }`** 안 맨 끝(`background-color` 줄 아래)에 테두리를 추가합니다.

```css
  background-color: #fff;
  border: 1px solid #e5e7eb;  /* ← 새로 추가 */
}
```

저장하고 **F12 → Elements** 에서 `<li class="product-card">` 줄에 마우스를 올려 보세요. 화면의 카드 옆에 크기 말풍선이 `242 × …` 처럼 보여요(테두리 1px이 양쪽에 더해져서).

이제 `style.css` **맨 위**(첫 줄 `body {` 위)에 칩니다.

```css
*,
*::before,
*::after {
  box-sizing: border-box;
}
```

### 🤔 예상해 보기
저장하면 카드의 화면 너비는 몇 px이 될까요? 박스 그림의 가장 안쪽 내용 영역 너비는요?

<details>
<summary>정답 보기</summary>

카드 너비는 **240px**, 내용 영역은 240 − 1 − 1 = **238px** 이에요. 테두리가 `width` 안으로 들어오면서 내용이 그만큼 양보한 거예요. 그림(`width: 100%`)도 내용 영역을 따라 238px이 돼요.
</details>

### 한 줄씩 뜯어보기
| 코드 | 뜻 |
|---|---|
| `*` | 모든 요소 |
| `*::before, *::after` | 모든 요소의 앞·뒤에 붙는 가상 요소까지 |
| `box-sizing: border-box;` | "width·height 안에 padding과 border까지 포함해서 계산해" |

### 💡 왜 맨 위에 둘까?
`box-sizing` 은 부모에게 줘도 자식에게 **상속되지 않는** 속성이에요(MDN). 그래서 `body` 하나에 주는 대신 `*`(모든 요소)에 줍니다. 파일 맨 위에 두는 건 "이 사이트의 기본 규칙"이라는 **관례**예요. `*` 는 점수(명시도)가 0이라 어디에 두든 다른 규칙을 이기지 않아요.

### 🔧 바꿔보기
- 맨 위 규칙의 `border-box` 를 `content-box` 로 바꾸고 박스 그림을 다시 보세요. 카드가 다시 242px이 돼요. 확인했으면 `border-box` 로 돌려 두세요.

---

## 4. margin 상쇄 — 겹치는 바깥 여백

### 개념 이해
위아래로 붙은 두 상자의 바깥 여백은 **더해지지 않고, 큰 쪽 하나만 남아요.** 이걸 margin 상쇄(겹침)라고 해요.

```
 ┌─ 카드 1 ─┐
 └─────────┘
   margin-bottom 24px ┐
                      ├─ 겹쳐서 24px만 남음 (40px 아님!)
   margin-top 16px    ┘
 ┌─ 카드 2 ─┐
 └─────────┘
```

MDN이 정리한 규칙(오늘 알아 둘 것만):
- **위아래 방향에서만** 일어나요. 좌우 margin은 겹치지 않아요.
- 둘 다 양수면 **큰 값**이 남아요.
- 부모 안의 첫째·마지막 자식 margin이 부모 margin과 겹치기도 해요(부모에 padding·border가 없을 때).
- **flex·grid 상자 안에서는 겹치지 않아요.** (W10에서 flex를 배우면 이 걱정이 줄어들어요.)

### ✍️ 따라 치기 — Step 7. margin 상쇄
**Step 1의 `.product-card { }`** 안 맨 끝(Step 6에서 넣은 `border` 줄 아래)에 두 줄을 추가합니다.

```css
  border: 1px solid #e5e7eb;
  margin-top: 16px;     /* ← 새로 추가 */
  margin-bottom: 24px;  /* ← 새로 추가 */
}
```

### 🤔 예상해 보기
카드 1의 아래 여백 24px, 카드 2의 위 여백 16px. 두 카드 사이는 몇 px 떨어질까요?

<details>
<summary>정답 보기</summary>

**24px** 이에요. 24 + 16 = 40이 아니라, 둘 중 **큰 값 24px** 하나만 남아요.
DevTools Elements 패널에서 카드 1(`<li class="product-card">`)과 카드 2 줄에 차례로 마우스를 올려 보세요. 카드 1의 아래 margin(24px)과 카드 2의 위 margin(16px)이 칠해지는 자리가 **같은 공간에 겹쳐** 있어요.
</details>

### 한 줄씩 뜯어보기
| 코드 | 뜻 |
|---|---|
| `margin-top: 16px;` | 카드 위 바깥 여백 |
| `margin-bottom: 24px;` | 카드 아래 바깥 여백 |

### 💡 왜 알아야 할까?
"분명 40px을 줬는데 화면은 24px이에요!" — 퍼블리싱에서 자주 만나는 혼란이에요. 실무에서는 헷갈리지 않게 **간격을 한쪽 방향(예: 아래쪽 margin)으로만 주는** 습관을 들이거나, W10부터 배우는 flex의 `gap` 으로 간격을 줘요.

---

## 5. 가운데 두기 — max-width와 margin auto

### 개념 이해
큰 모니터에서 글과 카드가 화면 왼쪽 끝부터 오른쪽 끝까지 퍼지면 읽기 힘들어요. 그래서 **"최대 너비"를 정하고 가운데에 두는** 방법을 써요.

| 코드 | 뜻 |
|---|---|
| `max-width: 480px;` | 넓어도 480px까지만. 화면이 좁으면 그보다 작아져요 |
| `margin: 0 auto;` | 위아래 0, **좌우 auto** → 남는 공간을 양쪽에 똑같이 나눠 가운데로 |

`width: 480px` 과의 차이: `width` 는 화면이 좁아져도 480px을 고집해서 **가로 스크롤**이 생기고, `max-width` 는 좁은 화면에서 알아서 줄어들어요.

### ✍️ 따라 치기 — Step 8. max-width와 margin auto로 가운데 두기
`style.css` 맨 아래에 이어서 칩니다.

```css
.page {
  max-width: 480px;
  margin: 0 auto;
}
```

### 🔍 결과 확인
- 브라우저 창을 넓게 하면, 카드 두 장이 화면 맨 왼쪽이 아니라 **가운데 쪽 480px 기둥 안**(그 기둥의 왼쪽)으로 옮겨져요.
- DevTools Elements 패널에서 `<main class="page">` 줄에 마우스를 올리면, 화면에서 480px 기둥과 양쪽의 넓은 margin이 서로 다른 색으로 칠해져 보여요.
- 창을 480px보다 좁게 줄이면 기둥도 함께 줄어들어요.

### 🔧 바꿔보기
- Step 1의 `.product-card { }` 안 `width: 240px;` 를 `width: 100%;` 로 바꿔 보세요. 카드가 480px 기둥을 **꽉 채워요.** 그림도 따라 커지죠. 확인했으면 `240px` 로 돌려 두세요.
- Step 8의 `max-width: 480px;` 를 `width: 480px;` 로 바꾸고 창을 아주 좁게 줄여 보세요. 이번에는 기둥이 줄지 않아서 **가로 스크롤**이 생겨요. 확인했으면 `max-width` 로 돌려 두세요.

### 💡 왜 이렇게 쓸까?
`max-width` + `margin: 0 auto` 는 거의 모든 웹사이트의 본문 영역에 들어가는 공식 같은 조합이에요. W14 반응형에서도 계속 써요.
> ⚠️ `margin: 0 auto` 로 가운데 가는 것은 **너비가 정해진 블록 상자**예요. 글자를 가운데로 보내는 건 W07의 `text-align: center` 예요. 둘을 헷갈리지 마세요.

---

## 실습 과제

### 기본 과제 — 캔버스 스니커즈 카드 상자 다듬기
> 🔴 **AI 없이** 해요 · 막히면 🟡 "정답 말고 **힌트만** 줘"

강의 자료의 `exercises/` 폴더를 VS Code로 열고(**File → Open Folder…**) `index.html` 을 Live Server로 엽니다. `index.html` 은 완성되어 있고, `style.css` 에는 W07 글자 스타일이 미리 들어 있어요. `style.css` 의 **TODO** 를 순서대로 채우세요.
`/* TODO ... */` 는 주석(메모)이에요. 지우지 말고 **그 아래 빈 줄에** 코드를 치세요. TODO 5·6·7은 이미 있는 규칙의 `{ }` **안**에 들어 있으니, 그 안의 빈 줄에 치면 돼요.

할 일 요약:
1. 모든 요소(`*`, `*::before`, `*::after`)에 `box-sizing: border-box`
2. `.product-card` 너비 260px, 배경 `#fff`, 테두리 1px 실선 `#e5e7eb`, 바깥 여백 위아래 24px·좌우 auto(화면 가운데)
3. `.product-image` 너비를 카드에 꽉 차게(100%)
4. `.product-info` 안쪽 여백 네 방향 16px
5. `.product-category` 안쪽 여백 위아래 4px·좌우 8px, 테두리 1px 실선 `#2563eb`
6. `.product-name` 바깥 여백 위 8px·좌우 0·아래 4px (한 줄로)
7. `.product-price` 바깥 여백 모두 0
8. `.product-list` 의 바깥 여백·안쪽 여백 0, 목록 점 없애기

다 채우면 DevTools로 카드를 확인해 보세요. 카드 너비가 정확히 **260px** 이면 성공이에요.

### 도전 과제 — MY SHOP 쿠폰 상자
> 🟢 **AI 써도 돼요** — 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 해요

`exercises/challenge.html` 은 완성되어 있고, `exercises/challenge.css` 에 힌트만 있어요. (`challenge.html` 을 Live Server로 따로 열어요.)
아래 Figma 시안 값대로 상자를 만들어 보세요.

| 부분 | 값 |
|---|---|
| 쿠폰 상자 `.coupon` | 최대 너비 360px, 화면 가운데, 위아래 바깥 여백 24px, 안쪽 여백 24px, 테두리 2px **점선(dashed)** `#2563eb`, 배경 `#eff6ff` |
| 제목 `.coupon-title` | 바깥 여백 위 0, 아래 8px |
| 설명 `.coupon-desc` | 바깥 여백 위 0, 아래 16px |
| 코드 `.coupon-code` | 바깥 여백 0, 안쪽 여백 위아래 8px·좌우 16px, 테두리 1px 실선 `#2563eb`, 배경 `#fff`, 글자 가운데 정렬 |

- 힌트: 창을 360px보다 좁게 줄여도 가로 스크롤이 생기지 않아야 해요. (`width` 와 `max-width` 중 무엇?)
- 힌트: DevTools 박스 그림으로 쿠폰 상자의 바깥 너비가 정확히 360px인지 확인하세요. 360이 아니라면 무엇을 빠뜨렸을까요?

정답은 `solutions/` 폴더에 있어요. **먼저 스스로 끝까지 해 본 다음** 비교하세요.

---

## 자주 나는 오류

CSS는 틀려도 빨간 오류창이 뜨지 않아요. 화면이 생각과 다르면 **DevTools 박스 그림**부터 보세요.

| 증상 | 원인 | 해결 |
|---|---|---|
| 테두리가 안 보임 | `border` 에 모양(`solid` 등)을 빠뜨림 — 기본 모양이 `none` | `border: 1px solid #색;` 세 가지 모두 |
| 카드가 시안보다 몇 px 큼 | `box-sizing: border-box` 가 없어 padding·border가 width 밖에 더해짐 | 파일 맨 위에 `*, *::before, *::after { box-sizing: border-box; }` |
| 두 상자 사이가 생각보다 좁음 (16+24인데 24) | 위아래 margin 상쇄 — 큰 값만 남음 | 간격은 한쪽 방향 margin으로만, 또는 W10의 flex `gap` |
| 간격을 0으로 했는데 여백이 남음 | `<h2>`, `<p>`, `<ul>` 의 브라우저 기본 margin·padding | DevTools 박스 그림에서 어느 요소의 margin인지 찾아서 0으로 |
| `margin: 0 auto` 인데 가운데로 안 감 | 너비(`width`/`max-width`)를 정하지 않아 이미 꽉 찬 상자 | 너비를 먼저 정하기 |
| 창을 줄이면 가로 스크롤이 생김 | `width` 로 고정 | `max-width` 로 |
| 값이 엉뚱한 방향에 들어감 | 값 2·3·4개의 순서를 헷갈림 | **위에서 시작해 시계 방향**: 위 → 오른쪽 → 아래 → 왼쪽 |
| 그 줄 아래까지 적용 안 됨 | 앞 줄 끝 `;` 빠뜨림 | 줄마다 `;` |

## 오늘의 체크리스트
- [ ] 상자의 네 겹을 안쪽부터 순서대로 말할 수 있다 (content → padding → border → margin)
- [ ] `padding` 과 `margin` 의 차이(배경색이 칠해지는지)를 설명할 수 있다
- [ ] 값 1·2·3·4개 축약형을 시계 방향 규칙으로 읽을 수 있다
- [ ] `box-sizing: border-box` 를 왜 전체에 거는지 설명할 수 있다
- [ ] DevTools 박스 그림으로 요소의 실제 크기와 여백을 확인할 수 있다
- [ ] `max-width` + `margin: 0 auto` 로 영역을 가운데에 둘 수 있다

## 다음 시간 예고
오늘 `상의` 태그에 위아래 padding을 줘도 줄이 밀려나지 않아 이상했죠? `<span>` 은 **인라인** 상자라서 그래요.
다음 시간(W09)에는 상자의 **종류(`display`)** — 블록·인라인·인라인 블록 — 와 **배경 그림**, **넘침(`overflow`)**, **둥근 모서리와 그림자**를 배워서 상품 카드를 진짜 쇼핑몰 카드처럼 다듬어요.
