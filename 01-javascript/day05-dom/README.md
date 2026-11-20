# Day 05. DOM — JavaScript로 화면 바꾸기

> 📅 과정 69~70일차 · [218일 목차](../../README.md)

> 🤖 **AI 사용**: 🔴 따라 치기·실습 과제는 **AI 없이** · 🟡 막히면 "정답 코드 말고 **힌트만** 줘"로 묻기 · 🟢 도전 과제는 AI를 써도 돼요. 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 내 것이에요 ([왜?](../../00-web/w01-start/README.md#ai를-쓰는-규칙))

> ⏱ **수업 시간**(예정): 이 회차는 **이틀**이에요(하루 4교시, 교시마다 수업 50분 + 쉬는 시간 10분). 강사 설명 총 105분 · 훈련생 실습 총 295분 = 수업 400분. 어느 날 몇 교시에 하는지는 절 제목 아래 `[첫날 N교시]` 를 보세요. 늦어져도 괜찮아요 — 기본 과제까지가 목표예요

> 지금까지는 콘솔에만 글자를 찍었죠? 오늘부터는 **화면 자체**를 바꿉니다.
> HTML이 Figma 파일이라면, DOM은 **레이어 패널**이에요. JS는 레이어 패널에서 레이어를 골라 글자를 고치고, 색을 바꾸고, 새 레이어를 만들어 넣습니다.

> ✍️ **오늘의 약속**: 코드는 복사하지 말고 **직접 쳐 보세요.** 오타가 나고 그걸 고치는 과정이 공부입니다.
> 막히면 `examples/` 폴더의 완성본과 **한 줄씩** 비교해 보세요.

## 오늘의 목표

> ⏱ [첫날 1교시] 강사 설명 3분

- [ ] `querySelector`로 화면 요소를 찾아 글자(`textContent`)와 클래스(`classList`)를 바꿀 수 있다.
- [ ] `createElement`와 `append`로 새 요소를 만들어 화면에 넣을 수 있다.
- [ ] 상품 배열을 `map`으로 카드 요소 배열로 바꿔 화면에 그릴 수 있다.

## 오늘 쓰는 말 (용어 사전)

> ⏱ [첫날 1교시] 강사 설명 5분

| 용어 | 쉬운 뜻 |
|---|---|
| DOM (돔, Document Object Model) | 브라우저가 HTML을 읽고 만든 **레이어 패널 같은 나무 구조**. JS는 이걸 통해 화면을 바꾼다 |
| 요소 (Element, 엘리먼트) | `<h1>`, `<button>` 같은 태그 하나하나. Figma의 **레이어 하나** |
| `document` (도큐먼트) | 지금 열린 HTML 문서 전체. 모든 요소 찾기는 여기서 시작한다 |
| 선택자 (Selector) | 요소를 찾는 주소. CSS에서 쓰던 `h1`, `.header`, `.filter-btn` 그대로 |
| 속성 (Property, 프로퍼티) | JS에서 요소가 가진 값. `textContent`(글자), `src`(이미지 주소)처럼 `요소.` 뒤에 쓴다 |
| HTML 속성 (Attribute, 어트리뷰트) | HTML 태그 안에 쓰는 `이름="값"`. `src="..."`, `alt="..."`, `aria-label="..."` 등. 많은 HTML 속성은 같은 이름의 JS 속성(`image.src`)으로도 바꿀 수 있다 |
| 메서드 (Method) | 요소에 시키는 일. `append(...)`처럼 이름 뒤에 `()`가 붙는다 |
| `null` (널) | "찾아봤는데 **없음**". 선택자가 틀리면 `querySelector`가 `null`을 돌려준다 |
| NodeList (노드리스트) | `querySelectorAll`이 돌려주는 요소 **목록**. 배열처럼 `[0]`, `length`, `forEach`를 쓸 수 있다 |
| XSS (엑스에스에스) | 남이 넣은 글자 속 코드가 내 사이트에서 실행되는 보안 사고 (7절에서 설명) |
| `<!-- -->` 와 `//` | 각각 HTML과 JS의 주석(브라우저가 무시하는 메모). 예제 파일의 `===== Step =====` 표시도 주석이에요 |

---

## 준비하기

> ⏱ [첫날 1교시] 강사 설명 총 3분 · 훈련생 실습 총 7분 (합계 10분)

0. 오늘 자료는 `01-javascript/day05-dom/` 안에 있어요.
1. 바탕화면(또는 수업 폴더)에 `js-day05` 폴더를 새로 만들고, VS Code 메뉴 **File → Open Folder…** 로 엽니다.
2. 강의 자료 `day05-dom/examples/` 에서 **`style.css`, `data.js` 두 파일과 `images` 폴더를 통째로 복사**해 `js-day05` 폴더에 붙여 넣습니다.
   - `style.css`: 상품 앱 디자인(CSS). 오늘은 JS 공부 날이라 CSS는 치지 않아요.
   - `data.js`: 상품 8개가 들어 있는 배열 `products`. Day 04에서 만든 상품 데이터와 같은 모양이에요. 열어서 한 번 읽어 보세요.
   - `images` 폴더: 상품 사진 8장(`shirt.jpg` 등). 폴더 **이름도 위치도 그대로** 두세요. (같은 그림이 `docs/shared/images/`에도 있어요.)
3. 탐색기에서 **새 파일** 아이콘으로 `index.html`, `main.js` 두 파일을 만듭니다.

```
js-day05/
├─ index.html   ← 직접 침
├─ main.js      ← 직접 침
├─ style.css    ← 복사
├─ data.js      ← 복사
└─ images/      ← 폴더째 복사
   ├─ shirt.jpg
   ├─ knit.jpg
   └─ ... (모두 8장)
```

---

> 🔴 여기부터 실습 과제까지 **따라 치기는 AI 없이** · 막히면 🟡 "정답 말고 **힌트만** 줘"

## 1. DOM이 뭘까? — HTML ↔ Figma 레이어 패널

> ⏱ [첫날 1~2교시] 강사 설명 총 13분 · 훈련생 실습 총 25분 (합계 38분)

### 개념 이해

⏱ 강사 설명 7분

Figma 왼쪽 **레이어 패널**을 떠올려 보세요. 프레임 안에 그룹이 있고, 그룹 안에 텍스트·사각형 레이어가 들어 있죠. 브라우저도 HTML을 읽으면 똑같은 **나무(트리) 구조**를 만들어요. 이걸 **DOM**이라고 부릅니다.

```
HTML 코드                         DOM (레이어 패널처럼 보면)
<body>                            ▾ body
  <header class="header">           ▾ header.header
    <h1>MY SHOP</h1>                    T h1  "MY SHOP"
    <input class="search">              ▭ input.search
  </header>                         ▾ nav.filters
  <nav class="filters">                 ▭ button.filter-btn "전체"
    <button ...>전체</button>           ▭ button.filter-btn "상의" ...
```

| Figma에서 하던 일 | JS로 하는 법 | 오늘 배우는 곳 |
|---|---|---|
| 레이어 패널에서 레이어 클릭해 고르기 | `document.querySelector('선택자')` | 2절 |
| 텍스트 레이어 글자 고치기 | `요소.textContent = '새 글자'` | 3절 |
| 스타일(컴포넌트 속성) 바꿔 끼우기 | `요소.classList.add('클래스')` | 5절 |
| 오른쪽 속성 패널에서 색 직접 바꾸기 | `요소.style.backgroundColor = '색'` | 6절 |
| 레이어 눈 👁 아이콘 끄기 | `요소.hidden = true` | 6절 |
| 새 레이어 만들어 프레임 안에 넣기 | `document.createElement` + `append` | 8절 |

> 💡 HTML 파일 자체는 바뀌지 않아요. JS가 바꾸는 건 **브라우저가 들고 있는 DOM**이에요. 새로고침하면 HTML대로 처음부터 다시 만들어집니다. (Figma에서 프로토타입을 재생해도 원본 디자인은 그대로인 것처럼요.)

### ✍️ 따라 치기 — Step 1. 화면 뼈대 만들기

⏱ 훈련생 실습 22분

`index.html`에 아래를 직접 쳐 보세요. (`!` + Tab으로 뼈대를 만든 뒤 `lang="ko"`로 고치고, 안쪽만 쳐도 돼요.) 먼저 `<head>`와 헤더 부분입니다.

```html
<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <title>JS Day 05 — MY SHOP</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <header class="header">
    <h1>MY SHOP</h1>
    <input class="search" type="text" placeholder="상품 이름 검색">
  </header>
```

이어서 `</header>` 바로 아래에 나머지를 칩니다.

```html
  <nav class="filters">
    <button class="filter-btn is-active" type="button">전체</button>
    <button class="filter-btn" type="button">상의</button>
    <button class="filter-btn" type="button">하의</button>
    <button class="filter-btn" type="button">신발</button>
    <button class="filter-btn" type="button">가방</button>
  </nav>

  <p class="result-count">0개 상품</p>
  <ul class="product-list"></ul>
  <p class="empty">조건에 맞는 상품이 없어요.</p>
```

마지막으로 `</body>` 바로 위에 스크립트 두 줄과 닫는 태그를 칩니다.

```html
  <script src="data.js"></script>
  <script src="main.js"></script>
</body>
</html>
```

### 🔍 결과 확인

⏱ 훈련생 실습 3분

Live Server로 열면 **MY SHOP** 헤더, 검색창, 동그란 버튼 5개, `0개 상품`, `조건에 맞는 상품이 없어요.` 가 보여요. 상품 카드는 아직 없어요. `<ul class="product-list"></ul>`이 **비어 있기** 때문이에요. 오늘의 최종 목표는 이 빈 `<ul>`을 JS로 채우는 거예요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 6분

| 코드 | 뜻 |
|---|---|
| `<script src="data.js">` 가 `main.js`보다 위 | 위에서 아래로 실행되니까 `products` 배열이 **먼저** 만들어져요. 그래서 `main.js`에서 `products`를 바로 쓸 수 있어요 |
| 두 `<script>`가 `</body>` 바로 위 | 화면 요소를 다 읽은 **다음에** JS가 실행돼야 요소를 찾을 수 있어요 (Day 01에서 배운 이유) |
| `class="filter-btn is-active"` | 클래스 두 개. `is-active`가 붙은 버튼만 검은색이에요 (`style.css`에 그렇게 적혀 있어요) |

> ⚠️ 일반 `<script>` 여러 개는 **변수 이름 공간을 함께 써요.** `data.js`에 `const products`가 있으니 `main.js`에서 `const products = ...`를 또 만들면 `Identifier 'products' has already been declared` 오류가 나요.

---

## 2. querySelector — 레이어 고르기

> ⏱ [첫날 2교시] 강사 설명 총 9분 · 훈련생 실습 총 9분 (합계 18분)

### 개념 이해

⏱ 강사 설명 5분

`document.querySelector('선택자')`는 "문서에서 이 선택자에 맞는 **첫 번째** 요소를 찾아 줘"라는 뜻이에요. 선택자는 CSS에서 쓰던 그대로예요.

| 선택자 | 찾는 것 | CSS에서 본 적 있죠? |
|---|---|---|
| `'h1'` | 첫 번째 `<h1>` | `h1 { }` |
| `'.header'` | `class="header"`인 첫 요소 | `.header { }` |
| `'.filters .filter-btn'` | `.filters` 안의 첫 `.filter-btn` | 자손 선택자 |

### ✍️ 따라 치기 — Step 2. querySelector로 요소 찾기

⏱ 훈련생 실습 6분

이제부터 따로 말이 없으면 **`main.js` 맨 아래에 이어서** 칩니다. 앞에서 친 코드는 지우지 마세요.

```js
const title = document.querySelector('h1');
console.log(title);
```

### 🔍 결과 확인

⏱ 훈련생 실습 3분

F12 → Console에 `<h1>MY SHOP</h1>` 처럼 **요소 모양**이 나와요. 그 줄에 마우스를 올리면 화면의 제목 부분이 표시돼요. "JS가 화면의 그 레이어를 손에 쥐었다"는 뜻이에요.

> 콘솔은 요소를 **지금 상태 그대로** 보여 줘요. 다음 Step에서 글자를 바꾸면, 이 줄도 바뀐 글자로 보일 수 있어요. 헷갈리지 마세요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 4분

| 코드 | 뜻 |
|---|---|
| `document` | 지금 열린 HTML 문서 전체 |
| `.querySelector('h1')` | "선택자 `h1`에 맞는 첫 요소를 찾아 줘" |
| `const title = ...` | 찾은 요소를 `title` 상자에 담아 두기. 다음부터는 `title`이라고만 부르면 돼요 |

---

## 3. textContent — 글자 읽고 바꾸기

> ⏱ [첫날 2교시] 강사 설명 총 9분 · 훈련생 실습 총 15분 (합계 24분)

### 개념 이해

⏱ 강사 설명 2분

Figma에서 텍스트 레이어를 더블클릭해 글자를 고치는 것처럼, `요소.textContent`로 요소 안의 **글자**를 읽거나 바꿀 수 있어요.

### ✍️ 따라 치기 — Step 3. textContent로 글자 바꾸기

⏱ 훈련생 실습 7분

`main.js` 맨 아래에 이어서 칩니다.

```js
console.log(title.textContent);
title.textContent = 'MINJI SHOP';

const countText = document.querySelector('.result-count');
countText.textContent = `${products.length}개 상품`;
```

### 🤔 예상해 보기

⏱ 훈련생 실습 2분

저장하기 전에 적어 보세요. ① 콘솔에 무엇이 나올까요? ② 화면의 제목과 `0개 상품`은 어떻게 바뀔까요?

### 🔍 결과 확인

⏱ 훈련생 실습 2분

- 콘솔: `MY SHOP` (바꾸기 **전에** 읽었으니까)
- 화면: 제목이 **MINJI SHOP**, 개수 문구가 **8개 상품**으로 바뀌어요.
- `index.html` 파일을 열어 보면? 여전히 `MY SHOP`, `0개 상품`이에요. 바뀐 건 DOM(브라우저 화면)뿐이에요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 4분

| 코드 | 뜻 |
|---|---|
| `title.textContent` (`=` 없이) | 글자 **읽기** |
| `title.textContent = 'MINJI SHOP'` | 글자 **바꾸기** (`=`는 "넣어라", Day 01) |
| `` `${products.length}개 상품` `` | 템플릿 리터럴(Day 03). `products.length`는 배열 길이 = 8 |

### 💡 왜 이렇게 쓸까?

⏱ 강사 설명 3분

`'8개 상품'`이라고 직접 쓰지 않고 `products.length`로 계산한 이유: 상품이 10개가 되면 **코드는 그대로 두고** 숫자만 저절로 맞게 바뀌어요. 데이터가 화면을 결정하게 만드는 것, 오늘의 핵심 생각이에요.

### 🔧 바꿔보기

⏱ 훈련생 실습 4분

- Step 3의 `title.textContent = 'MINJI SHOP';`에서 `'MINJI SHOP'`을 여러분 가게 이름으로 고쳐 보세요.
- Step 3의 `` `${products.length}개 상품` ``을 `` `총 ${products.length}개의 상품이 있어요` ``로 고치면? → 화면에 `총 8개의 상품이 있어요`

---

## 4. querySelectorAll — 여러 개 한꺼번에 고르기

> ⏱ [첫날 2~3교시] 강사 설명 총 7분 · 훈련생 실습 총 16분 (합계 23분)

### 개념 이해

⏱ 강사 설명 3분

Figma에서 Shift를 누르고 레이어 여러 개를 고르듯, `querySelectorAll`은 선택자에 맞는 요소를 **전부** 찾아 목록(NodeList)으로 돌려줘요. 목록이라서 Day 04에서 배운 배열처럼 `length`, `[0]`, `forEach`를 쓸 수 있어요.

### ✍️ 따라 치기 — Step 4. querySelectorAll로 여러 개 찾기

⏱ 훈련생 실습 8분

`main.js` 맨 아래에 이어서 칩니다.

```js
const filterButtons = document.querySelectorAll('.filter-btn');
console.log(filterButtons.length);

filterButtons.forEach((button) => {
  console.log(button.textContent);
});
```

### 🤔 예상해 보기

⏱ 훈련생 실습 2분

콘솔에 몇 줄이, 무엇이 나올까요? `index.html`의 버튼을 보고 적어 보세요.

### 🔍 결과 확인

⏱ 훈련생 실습 2분

```
5
전체
상의
하의
신발
가방
```

### 한 줄씩 뜯어보기

⏱ 강사 설명 4분

| 코드 | 뜻 |
|---|---|
| `querySelectorAll('.filter-btn')` | `.filter-btn` 요소를 **모두** 찾아 목록으로 |
| `filterButtons.length` | 목록에 든 개수 → 5 |
| `forEach((button) => { ... })` | 목록의 요소를 하나씩 `button`이라는 이름으로 꺼내 `{ }` 안을 실행 (Day 04) |

### 💥 일부러 틀려 보기

⏱ 훈련생 실습 4분

Step 4의 `querySelectorAll`을 `querySelector`(All 없이)로 바꾸고 저장해 보세요.

```
Uncaught TypeError: filterButtons.forEach is not a function
```
`querySelector`는 요소 **하나**만 돌려줘요. 요소 하나에는 `forEach`가 없으니 "forEach라는 기능이 없어요"라고 해요. 콘솔의 `length`도 `undefined`로 나왔을 거예요. 확인했으면 다시 `querySelectorAll`로 고쳐 두세요.

---

## 5. classList — 클래스 붙이고 떼기

> ⏱ [첫날 3교시] 강사 설명 총 9분 · 훈련생 실습 총 17분 (합계 26분)

### 개념 이해

⏱ 강사 설명 5분

Figma에서 버튼 인스턴스의 Variant를 `Default` → `Active`로 바꿔 끼우면 모양이 한 번에 바뀌죠. 웹에서는 **클래스**가 그 역할을 해요. 모양은 CSS에 미리 만들어 두고, JS는 **클래스만 붙였다 뗐다** 합니다.

| 메서드 | 하는 일 |
|---|---|
| `classList.add('이름')` | 클래스 붙이기 |
| `classList.remove('이름')` | 클래스 떼기 |
| `classList.toggle('이름')` | 있으면 떼고, 없으면 붙이기 (스위치) |
| `classList.contains('이름')` | 붙어 있는지 `true`/`false`로 답하기 |

### ✍️ 따라 치기 — Step 5. classList로 클래스 붙이고 떼기

⏱ 훈련생 실습 7분

`main.js` 맨 아래에 이어서 칩니다.

```js
filterButtons[0].classList.remove('is-active');
filterButtons[1].classList.add('is-active');

console.log(filterButtons[1].classList.contains('is-active'));
console.log(filterButtons[0].classList.contains('is-active'));
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

- 화면: 검은 버튼이 `전체` → **`상의`** 로 옮겨 가요.
- 콘솔: `true`, `false`
- 지금은 버튼을 **눌러도** 아무 일이 없어요. "누르면 바뀌게" 하는 건 다음 시간(이벤트)에 배워요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 4분

| 코드 | 뜻 |
|---|---|
| `filterButtons[0]` | 목록의 0번째(첫 번째) = `전체` 버튼 |
| `.classList.remove('is-active')` | 클래스 이름만 써요. 점(`.`)은 **안 붙여요** |

### 💥 일부러 틀려 보기

⏱ 훈련생 실습 4분

Step 5의 `add('is-active')`를 `add('.is-active')`로 바꿔 보세요. 오류는 안 나는데 버튼이 검게 **안 변해요.** F12 → Elements 탭에서 그 버튼을 보면 `class="filter-btn .is-active"`처럼 점까지 이름으로 들어가 있어요. 오류가 안 나는 실수가 더 찾기 어려워요. 다시 `'is-active'`로 고쳐 두세요.

### 🔧 바꿔보기

⏱ 훈련생 실습 4분

- Step 5의 `filterButtons[1]`(두 군데)을 `filterButtons[3]`으로 고치면? → `신발` 버튼이 검게
- Step 5 아래에 `filterButtons[2].classList.toggle('is-active');`를 한 줄 추가하면? → `하의`도 검게. 같은 줄을 한 번 더 쓰면 다시 원래대로(스위치니까요). 확인했으면 추가한 줄은 지우세요.

---

## 6. style과 hidden — 직접 꾸미기, 숨기기

> ⏱ [첫날 3~4교시] 강사 설명 총 12분 · 훈련생 실습 총 14분 (합계 26분)

### 개념 이해

⏱ 강사 설명 5분

`요소.style.속성 = '값'`은 Figma 오른쪽 패널에서 그 레이어 하나의 색을 **직접** 바꾸는 것과 같아요. CSS 속성 이름의 하이픈(`-`)을 없애고 다음 글자를 대문자로 써요(카멜 표기법).

| CSS | JS `style` |
|---|---|
| `background-color` | `style.backgroundColor` |
| `border-bottom-color` | `style.borderBottomColor` |
| `font-size` | `style.fontSize` |

`요소.hidden = true`는 레이어 패널의 **눈 👁 아이콘 끄기**예요. `false`면 다시 보여요.

### ✍️ 따라 치기 — Step 6. style과 hidden으로 직접 꾸미기

⏱ 훈련생 실습 8분

`main.js` 맨 아래에 이어서 칩니다.

```js
const header = document.querySelector('.header');
header.style.backgroundColor = '#fff4e5';
header.style.borderBottomColor = '#ff9500';

const emptyMessage = document.querySelector('.empty');
emptyMessage.hidden = true;
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

헤더 배경이 연한 주황색이 되고, 아래쪽 선이 주황색으로 바뀌어요. 맨 아래 `조건에 맞는 상품이 없어요.` 문구는 **사라져요.**

### 한 줄씩 뜯어보기

⏱ 강사 설명 4분

| 코드 | 뜻 |
|---|---|
| `header.style.backgroundColor = '#fff4e5'` | 값은 CSS처럼 쓰되 **따옴표로 감싼 문자열**로 |
| `emptyMessage.hidden = true` | 숨기기. 상품이 있으니 "없어요" 문구는 필요 없죠 |

### 💡 왜 classList를 더 많이 쓸까?

⏱ 강사 설명 3분

`style`은 레이어 하나에 색을 **직접 칠하는** 방식이라, 디자인이 바뀌면 JS 코드를 여기저기 고쳐야 해요. 클래스는 Figma **스타일/Variant**처럼 CSS 한 곳에서 관리돼요. 그래서 "모양 바꾸기 = `classList`, 정말 그 자리에서 계산한 값만 `style`"이 좋은 습관이에요.

### 🔧 바꿔보기

⏱ 훈련생 실습 4분

- Step 6의 `'#fff4e5'`를 `'#e8f4ff'`(연한 파랑)로 고쳐 보세요.
- Step 6의 `emptyMessage.hidden = true;`에서 `true`를 `false`로 고치면? → 문구가 다시 보여요. 확인했으면 `true`로 돌려 두세요.

---

## 7. innerHTML — 태그까지 넣기 (주의!)

> ⏱ [첫날 4교시] 강사 설명 총 5분 · 훈련생 실습 총 13분 (합계 18분)

### 개념 이해

⏱ 강사 설명 3분

`textContent`는 **글자만** 넣어요. `<strong>` 같은 태그를 넣어도 글자 그대로 보여요. `innerHTML`은 넣은 문자열을 **HTML로 해석**해서 진짜 태그로 만들어요.

### ✍️ 따라 치기 — Step 7. innerHTML — 태그까지 넣기

⏱ 훈련생 실습 5분

`main.js` 맨 아래에 이어서 칩니다.

```js
countText.innerHTML = `<strong>${products.length}</strong>개 상품`;
```

### 🤔 예상해 보기

⏱ 훈련생 실습 2분

같은 문자열을 `textContent`에 넣었다면 화면에 어떻게 보였을까요? 먼저 적어 보고, Step 7의 `innerHTML`을 잠깐 `textContent`로 바꿔 확인해 보세요.

### 🔍 결과 확인

⏱ 훈련생 실습 2분

- `innerHTML`: **8**이 굵게 보이는 `8개 상품`
- `textContent`: `<strong>8</strong>개 상품` — 태그가 글자 그대로 보여요.

확인했으면 다시 `innerHTML`로 돌려 두세요.

### ⚠️ innerHTML 주의점 — 남이 쓴 글자는 절대 넣지 않기

⏱ 강사 설명 2분 · 훈련생 실습 4분

`innerHTML`은 문자열 속 HTML을 진짜로 만들기 때문에, 사용자가 입력한 글자(검색어, 댓글, 이름 등)를 넣으면 그 안에 숨은 코드가 **실행될 수 있어요.** 이런 보안 사고를 **XSS**라고 해요. MDN(웹 공식 문서)도 `innerHTML`을 XSS가 가장 흔히 일어나는 통로로 꼽아요.

아래는 **읽기만 하세요** (MDN의 예를 바꾼 것). 사용자가 이름 칸에 이런 글자를 넣었다고 해 볼게요.

```js
const userInput = "<img src='x' onerror='alert(1)'>";
countText.innerHTML = userInput; // 이미지 오류가 나면서 alert 코드가 실행돼요!
countText.textContent = userInput; // 그냥 글자로 보일 뿐, 실행되지 않아요
```

| 넣을 것 | 쓸 것 |
|---|---|
| 그냥 글자 (특히 사용자가 입력한 글자) | **`textContent`** |
| 내가 직접 쓴 고정 HTML (`<strong>` 등) | `innerHTML` 가능 |
| 요소를 새로 만들기 | **`createElement`** (다음 절) |

---

## 8. createElement와 append — 새 레이어 만들어 넣기

> ⏱ [첫날 4교시~둘째 날 1교시] 강사 설명 총 6분 · 훈련생 실습 총 12분 (합계 18분)

### 개념 이해

⏱ 강사 설명 2분

Figma에서 새 텍스트 레이어를 만들고(①), 글자를 쓰고(②), 원하는 프레임 안으로 끌어다 넣죠(③). JS도 똑같이 세 단계예요.

```
① document.createElement('p')   새 <p> 만들기 (아직 화면 밖, 공중에 떠 있음)
② p.textContent = '...'         내용 채우기
③ 부모.append(p)                부모 요소 안 맨 끝에 넣기 → 이제 화면에 보임
```

### ✍️ 따라 치기 — Step 8. createElement와 append

⏱ 훈련생 실습 7분

`main.js` 맨 아래에 이어서 칩니다.

```js
const notice = document.createElement('p');
notice.textContent = '5만 원 이상 무료 배송';
notice.style.padding = '0 24px';
header.after(notice);
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

헤더 바로 아래, 버튼들 위에 `5만 원 이상 무료 배송` 한 줄이 생겨요. F12 → Elements 탭에서 보면 `<header>` 다음에 `<p style="padding: 0px 24px;">5만 원 이상 무료 배송</p>`가 새로 들어가 있어요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 4분

| 코드 | 뜻 |
|---|---|
| `document.createElement('p')` | 새 `<p>` 요소 만들기. 아직 **화면에 없어요** |
| `header.after(notice)` | `header` **바로 다음 칸**(같은 층)에 넣기 |
| `부모.append(자식)` | 부모 **안쪽 맨 끝**에 넣기 (다음 Step부터 계속 써요) |

### 💥 일부러 틀려 보기

⏱ 훈련생 실습 3분

Step 8의 마지막 줄 `header.after(notice);`를 지우고 저장해 보세요. 오류는 없는데 문구가 **안 보여요.** 만들기만 하고 화면에 넣지 않았기 때문이에요. 다시 쳐 두세요.

---

## 9. 상품 카드 목록 그리기 — 오늘의 실습

> ⏱ [둘째 날 1~2교시] 강사 설명 총 13분 · 훈련생 실습 총 61분 (합계 74분)

### 개념 이해

⏱ 강사 설명 4분

이제 진짜 목표! `products` 배열 8개를 카드 8장으로 그립니다. 카드 한 장은 이런 구조예요 (강의 공통 화면 구조, Day 08과 Day 16에서도 똑같이 써요).

```html
<li class="product-card">
  <img class="product-image" src="..." alt="린넨 셔츠">
  <div class="product-info">
    <span class="product-category">상의</span>
    <h2 class="product-name">린넨 셔츠</h2>
    <p class="product-price">39,000원</p>
  </div>
  <button class="like-btn" type="button" aria-label="좋아요">♡</button>
</li>
```

> 💡 낯익죠? W04에서 직접 마크업하고 W06~W12에서 CSS로 꾸민 MY SHOP 상품 카드와 **클래스 이름이 똑같아요.** 그때는 카드 8장을 손으로 HTML에 썼다면, 오늘은 JS가 데이터를 보고 **대신 만들어** 줘요. 오늘 화면에는 '전체 상품' 제목이 없어서 상품 이름이 `h3` 가 아니라 `h2` 예요(W04에서 본 "제목 단계는 그 페이지의 목차에 맞춘다" 그 규칙).

계획은 Figma의 **컴포넌트 → 인스턴스**와 같아요.
1. "상품 하나를 받으면 카드 하나를 만들어 돌려주는" **함수**(컴포넌트)를 만든다. (Step 9~11)
2. 배열을 `map`으로 바꿔 상품마다 카드(인스턴스)를 만들고, `<ul>`에 한꺼번에 넣는다. (Step 12) — Day 04에서 "Day 05에서 `map`으로 카드 목록을 그린다"고 예고했던 바로 그 장면이에요.

> Step 9~11은 **함수 하나를 세 번에 나눠** 치는 거예요. Step 12까지 쳐야 화면에 카드가 보여요.

### ✍️ 따라 치기 — Step 9. 카드 함수 — 이미지

⏱ 훈련생 실습 13분

`main.js` 맨 아래에 이어서 칩니다. 첫 줄은 Day 03에서 만든 가격 모양 함수 `formatPrice` 그대로예요. 함수의 마지막 `}`는 Step 11에서 칠 거라 **아직 안 닫아요.**

> ⚠️ Step 9~10을 친 상태에서 저장하면 콘솔에 `Uncaught SyntaxError: Unexpected end of input`("코드가 덜 끝났어요")이 나고, **앞 Step 결과까지 전부 사라져요**(제목이 `MY SHOP`, 개수가 `0개 상품`으로 돌아감). SyntaxError는 파일 전체를 멈추니까요. 놀라지 말고 Step 11에서 마지막 `}`까지 치고 저장하면 돌아와요. (가능하면 Step 11까지 다 치고 저장하세요.)

```js
const formatPrice = (price) => `${price.toLocaleString('ko-KR')}원`;

function createProductCard(product) {
  const card = document.createElement('li');
  card.classList.add('product-card');

  const image = document.createElement('img');
  image.classList.add('product-image');
  image.src = product.image;
  image.alt = product.name;
```

| 코드 | 뜻 |
|---|---|
| `function createProductCard(product)` | 상품 하나(`product`)를 받는 함수 (Day 03) |
| `image.src = product.image` | HTML 속성(attribute) `src="..."`와 같은 이름의 JS 속성(property)에 값 넣기 |
| `image.alt = product.name` | 이미지가 안 떠도 상품 이름이 남도록 (접근성) |

> 📁 `data.js`의 사진 주소는 `'images/shirt.jpg'`처럼 앞에 `/`가 없는 **상대 경로**예요. 상대 경로는 **HTML 페이지(`index.html`)가 있는 폴더**에서 출발해 찾아요. 그래서 `images` 폴더가 `index.html` 바로 옆에 있어야 해요. 사진이 안 뜨면 ① `images` 폴더가 `index.html`과 같은 폴더에 있는지 ② 폴더 이름(`images`)과 파일 이름(`shirt.jpg`) 철자가 맞는지 확인하세요. 콘솔에 `GET .../images/shirt.jpg 404 (Not Found)`("그 주소에 파일이 없어요")가 보이면 위치나 이름이 틀린 거예요.

### ✍️ 따라 치기 — Step 10. 카드 함수 — 상품 정보

⏱ 훈련생 실습 14분

**함수 안**, Step 9에서 친 `image.alt = product.name;` 아래에 이어서 칩니다. (함수 안이라 앞에 두 칸 들여쓰기)

```js
  const info = document.createElement('div');
  info.classList.add('product-info');

  const category = document.createElement('span');
  category.classList.add('product-category');
  category.textContent = product.category;
```

바로 아래에 이어서:

```js
  const name = document.createElement('h2');
  name.classList.add('product-name');
  name.textContent = product.name;

  const price = document.createElement('p');
  price.classList.add('product-price');
  price.textContent = formatPrice(product.price);

  info.append(category, name, price);
```

| 코드 | 뜻 |
|---|---|
| `formatPrice(product.price)` | Step 9 첫 줄의 함수(Day 03). `39000` → `'39,000원'` |
| `info.append(category, name, price)` | 쉼표로 **여러 개를 순서대로** 한 번에 넣기 → 분류, 이름, 가격 순 |

### ✍️ 따라 치기 — Step 11. 카드 함수 — 좋아요 버튼과 반환

⏱ 훈련생 실습 11분

**함수 안**, `info.append(...)` 아래에 이어서 치고, 마지막 `}`로 함수를 닫습니다.

```js
  const likeButton = document.createElement('button');
  likeButton.classList.add('like-btn');
  likeButton.type = 'button';
  likeButton.setAttribute('aria-label', '좋아요');
  likeButton.textContent = product.liked ? '♥' : '♡';

  card.append(image, info, likeButton);
  return card;
}
```

| 코드 | 뜻 |
|---|---|
| `setAttribute('aria-label', '좋아요')` | HTML 속성(attribute)을 **이름 그대로** 넣기 (`aria-label`처럼 하이픈이 든 이름에 편해요). 화면 읽기 프로그램이 "좋아요 버튼"이라고 읽어 줘요 |
| `product.liked ? '♥' : '♡'` | 삼항 연산자(Day 02). 좋아요면 꽉 찬 하트, 아니면 빈 하트 |
| `return card;` | 다 만든 카드를 **함수 밖으로 돌려주기**. 이걸 빼먹으면 `undefined`가 나가요 |

### ✍️ 따라 치기 — Step 12. 배열로 카드 목록 그리기

⏱ 훈련생 실습 7분

이번엔 **함수 밖**, `main.js` 맨 아래에 이어서 칩니다.

```js
const productList = document.querySelector('.product-list');

const cards = products.map((product) => createProductCard(product));
productList.append(...cards);
```

### 🤔 예상해 보기

⏱ 훈련생 실습 2분

`cards` 배열에는 무엇이 몇 개 들어 있을까요? 아래 줄을 Step 12 맨 아래에 잠깐 쳐서 확인해 보세요. → `8` (카드 요소 8개). 확인했으면 지우세요.

```js
console.log(cards.length);
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

카드 **8장**이 나타나요! 각 카드에 사진, 분류, 이름, `39,000원` 같은 가격, 오른쪽 위 `♡` 버튼이 있어요. 사진 자리에 상품 이름(`alt`) 글자만 보이면 `images` 폴더 위치나 이름을 확인하세요(Step 9 아래 📁 안내).

### 한 줄씩 뜯어보기

⏱ 강사 설명 6분

| 코드 | 뜻 |
|---|---|
| `products.map((product) => createProductCard(product))` | 상품 배열 8개 → **카드 요소 배열** 8개 (Day 04의 `map`: 하나씩 바꿔 새 배열 만들기) |
| `createProductCard(product)` | 함수(컴포넌트)를 불러 카드(인스턴스) 하나 받기 |
| `productList.append(...cards)` | 전개 연산자(Day 04)로 배열을 펼쳐 `append(카드1, 카드2, …, 카드8)`처럼 한꺼번에 넣기 |

> 💡 `forEach`로 하나씩 넣어도 결과는 같아요: `products.forEach((product) => { productList.append(createProductCard(product)); });`
> 그래도 `map`을 먼저 익혀 두는 이유: React(Day 14)에서 목록을 그릴 때 **반드시 `map`** 으로 "데이터 배열 → 화면 배열"을 만들어요.

### 💥 일부러 틀려 보기 ①

⏱ 훈련생 실습 4분

Step 12의 `productList.append(...cards);`에서 점 세 개를 빼고 `productList.append(cards);`로 저장해 보세요. 오류는 없는데 카드 대신 `[object HTMLLIElement],[object HTMLLIElement],...` 같은 **이상한 글자**가 보여요. `append`는 배열을 받으면 요소로 넣지 못하고 글자로 바꿔 버려요. 다시 `...cards`로 고쳐 두세요.

### 💥 일부러 틀려 보기 ②

⏱ 훈련생 실습 4분

Step 12의 `'.product-list'`를 `'.product-lst'`로 틀리게 고쳐 보세요.

```
Uncaught TypeError: Cannot read properties of null (reading 'append')
```
- `querySelector`가 그런 요소를 못 찾아 `null`(없음)을 돌려줬어요.
- 그 `null`에 `append`를 하라고 하니 "null에서는 append를 읽을 수 없어요"라는 뜻이에요.
- **`null`이 보이면 선택자 철자부터 확인하세요.** 다시 `'.product-list'`로 고쳐 두세요.

### 💡 왜 이렇게 쓸까?

⏱ 강사 설명 3분

HTML에 카드 8장을 직접 쓰면, 상품이 바뀔 때마다 HTML을 고쳐야 해요. 지금 방식은 **데이터(배열)만 바꾸면 화면이 따라와요.** Day 07에는 이 배열을 파일(`products.json`)에서 불러오고, Day 08에는 검색·필터까지 붙입니다.

### 🔧 바꿔보기

⏱ 훈련생 실습 4분

- `data.js`에서 첫 상품의 `liked: false`를 `liked: true`로 고쳐 보세요. → 첫 카드 하트가 `♥`로. (확인 후 `false`로 돌려 두세요.)
- Step 11의 `likeButton.textContent = ...` 줄 아래에 `if (product.price >= 50000) { card.style.outline = '2px solid #ff9500'; }`를 넣으면? → 5만 원 이상인 카드 3장(와이드 데님, 캔버스 스니커즈, 레더 로퍼)에 주황 테두리.

---

## 실습 과제

> ⏱ [둘째 날 2~4교시] 훈련생 실습 101분

### 기본 과제 — 나만의 상품 목록 화면

⏱ 훈련생 실습 64분

> 🔴 **AI 없이** 해요 · 막히면 🟡 "정답 말고 **힌트만** 줘"

강의 자료의 `exercises/` 폴더를 VS Code로 열고 `exercise.js`의 **TODO**를 순서대로 채우세요. `index.html`을 Live Server로 열어 화면과 콘솔로 확인합니다. (`style.css`, `data.js`, `images` 폴더는 이미 들어 있어요.)
`// TODO` 줄은 지우지 말고 **그 아래 빈 줄에** 코드를 치세요.

할 일 요약:
1. 제목(`h1`) 글자를 내 가게 이름으로 바꾸기
2. `.result-count`에 `총 8개 상품` 보이기 (`products.length` 사용)
3. `전체` 버튼에서 `is-active` 떼고 `가방` 버튼에 붙이기
4. 카드 함수 안에서 가격 요소(`p.product-price`, `formatPrice`로 `39,000원`) 만들기
5. 5만 원 이상이면 가격 뒤에 ` · 무료배송` 붙이기
6. `map`으로 카드 배열을 만들고 `append(...cards)`로 `.product-list`에 넣기

### 도전 과제 — 필터 버튼 개수 + 최저가 강조

⏱ 훈련생 실습 17분

> 🟢 **AI 써도 돼요** — 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 해요

`exercises/challenge.js`에 직접 설계해 보세요. (힌트만 있어요!)
- 먼저 `exercises/index.html`에서 `<!-- <script src="challenge.js"></script> -->` 줄의 **`<!--` 와 `-->` 를 지워야** challenge.js가 실행돼요.
- 두 파일은 한 페이지에서 함께 실행되므로 **기본 과제에서 만든 이름(`shopTitle`, `countText`, `filterButtons`, `formatPrice`, `createProductCard`, `productList`, `cards`)은 다시 만들지 마세요.** 새 이름을 쓰거나, 기본 과제의 `filterButtons`처럼 **이미 있는 것을 그대로 써도 돼요.**
- 필터 버튼 글자를 `상의 (2)`처럼 개수와 함께 바꾸기 (`filter` + `length`)
- 가장 싼 상품의 카드에 주황 테두리 그리기

정답은 `solutions/` 폴더에 있어요. **먼저 스스로 끝까지 해 본 다음** 비교하세요.

### 🤖 AI 실무 — DOM 코드 보안 리뷰 (innerHTML)

⏱ 훈련생 실습 20분

> 🟢 **AI 써요** — 이 회차의 🔴 과제(따라 치기·기본 과제)를 **AI 없이** 끝낸 뒤에 해요. 일하는 순서는 [AI 실무 7단계](../../docs/AI-실무-설계.md#ai-실무-7단계) 그대로예요. [로드맵](../../docs/AI-실무-설계.md#2-여섯-단계-로드맵)에서는 **2단계 · AI와 짝 디버깅** 이에요.

| 도구 | AI 역할 | 오늘 익히는 실무 기술 |
|---|---|---|
| Claude · ChatGPT · Gemini 중 하나 (무료 플랜 가능) | 보안 리뷰어 | **보안 관점** 리뷰 받기 |

1. **맥락 주기**: 오늘 쓴 화면 그리기 코드를 붙여요.
2. **요청(사양)**: 아래를 붙여 넣고 `[ ]` 를 내 내용으로 채워요.

```text
이 코드에서 사용자가 입력한 글자가 innerHTML로 들어가 위험한 곳이 있는지 찾아 줘. 안전한 대안(textContent 등)도.
[코드]
```

3. **검증**: 위험하다고 한 곳에 `<img src=x onerror=alert(1)>` 를 **직접 넣어 보고** 정말 실행되는지 확인한 뒤 고쳐요.
4. **기록**: AI 사용 기록 3칸(맡긴 것 / 내가 고친 것 / 한 줄씩 설명할 수 있나?)을 채워요.

---

## 자주 나는 오류

> ⏱ [둘째 날 4교시] 강사 설명 8분

| 증상 (콘솔 메시지) | 원인 | 해결 |
|---|---|---|
| `Uncaught TypeError: Cannot read properties of null (reading 'append')` (오류 줄 **아래만** 멈춤) | 선택자 철자가 틀려 `querySelector`가 `null`을 돌려줌 | 선택자 철자, 클래스 앞 `.` 확인 |
| `Uncaught TypeError: Cannot set properties of null (setting 'textContent')` (오류 줄 **아래만** 멈춤) | ① 선택자 오타 ② `<script>`를 `<head>`에 둬서 요소가 생기기 **전에** 실행됨 | 스크립트를 `</body>` 바로 위로 |
| `Uncaught TypeError: filterButtons.forEach is not a function` (오류 줄 **아래만** 멈춤) | `querySelectorAll` 대신 `querySelector`를 씀 | 여러 개면 `All` |
| `Uncaught ReferenceError: products is not defined` (오류 줄 **아래만** 멈춤) | `data.js`를 안 복사했거나, `<script src="data.js">`가 빠졌거나 `main.js`보다 아래 있음 | `data.js` 줄을 `main.js` 위에 |
| `Uncaught SyntaxError: Identifier 'products' has already been declared` (**다른 출력도 전부 사라짐**) | `main.js`에서 `products`를 또 만듦 (`data.js`와 이름 공간을 같이 씀) | 새 이름을 쓰기 |
| 오류는 없는데 클래스가 안 먹음 | `classList.add('.is-active')`처럼 점을 붙임 | 클래스 이름만: `'is-active'` |
| `Uncaught SyntaxError: Unexpected end of input` (**다른 출력도 전부 사라짐**) | 함수의 `{`를 열고 `}`로 안 닫음 (Step 9~10만 치고 저장) | Step 11의 마지막 `}`까지 치기 |
| 오류는 없는데 새 요소가 안 보임 | `createElement`만 하고 `append`(또는 `after`)를 안 함 | 화면에 넣는 줄 추가 |
| 카드 자리에 `undefined`라는 글자가 보임 | 카드 함수에 `return card;`가 없음 | 함수 끝에 `return` |
| 카드 대신 `[object HTMLLIElement],...` 글자가 보임 | `append(cards)` — 전개(`...`)를 빼먹음 | `append(...cards)` |
| `GET .../images/shirt.jpg 404 (Not Found)` (사진 자리에 상품 이름 글자만 보임, 다른 코드는 정상) | `images` 폴더를 안 복사했거나, `index.html`과 다른 폴더에 두었거나, 이름 철자가 다름 | `images` 폴더를 `index.html` 바로 옆에, 이름은 `images` 그대로 |

## 오늘의 체크리스트

> ⏱ [둘째 날 4교시] 훈련생 실습 5분

- [ ] HTML과 DOM의 관계를 "레이어 패널"로 설명할 수 있다
- [ ] `querySelector`와 `querySelectorAll`의 차이를 안다
- [ ] `textContent`로 글자를 읽고 바꿀 수 있다
- [ ] 사용자가 입력한 글자는 `innerHTML`이 아니라 `textContent`로 넣는다
- [ ] `classList.add/remove/toggle`로 모양을 바꿀 수 있다
- [ ] `createElement` → 내용 채우기 → `append` 세 단계로 요소를 만든다
- [ ] 배열을 `map`으로 카드 배열로 바꿔 목록을 그릴 수 있다

## 다음 시간 예고

> ⏱ [둘째 날 4교시] 강사 설명 3분

오늘 만든 화면은 예쁘지만 **눌러도 아무 반응이 없어요.** 다음 시간에는 **이벤트**를 배워 버튼을 누르면 탭이 바뀌고, 모달이 열리고, 다크 모드가 켜지는 **인터랙션**을 만듭니다. Figma 프로토타입의 "On click → Navigate to"를 코드로 쓰는 셈이에요.
