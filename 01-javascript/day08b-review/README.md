# JS 종합 복습

> 📅 과정 85~86일차 · [218일 목차](../../README.md)

> 🤖 **AI 사용**: 🔴 따라 치기·실습 과제는 **AI 없이** · 🟡 막히면 "정답 코드 말고 **힌트만** 줘"로 묻기 · 🟢 도전 과제는 AI를 써도 돼요. 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 내 것이에요 ([왜?](../../00-web/w01-start/README.md#ai를-쓰는-규칙))

> ⏱ **수업 시간**(예정): 이 회차는 **이틀**이에요(하루 4교시, 교시마다 수업 50분 + 쉬는 시간 10분). 강사 설명 총 53분 · 훈련생 실습 총 347분 = 수업 400분. 어느 날 몇 교시에 하는지는 절 제목 아래 `[첫날 N교시]` 를 보세요. 늦어져도 괜찮아요 — 기본 과제까지가 목표예요

> Day 05부터 배운 **DOM·이벤트·fetch·async**, 그리고 인터랙션·폼 검사·디버깅까지 한 번에 정리하는 날이에요.
> 먼저 "이 코드는 **어떤 순서로** 실행될까?"를 손으로 풀고, 그다음 **장바구니 미니 앱**을 만들며 전부 묶어요. Figma에서 흩어진 화면들을 하나의 **프로토타입 흐름**으로 연결해 보는 날이라고 생각하세요.

> ✍️ **오늘의 약속**: 코드는 복사하지 말고 **직접 쳐 보세요.** 오타가 나고 그걸 고치는 과정이 공부입니다.
> 막히면 `examples/` 폴더의 완성본과 **한 줄씩** 비교해 보세요.

> ⚠️ 오늘도 **반드시 Live Server로** 엽니다. (`import`와 `fetch`를 써요)

> 📝 **문제 푸는 법**: 문제 코드를 보면 **먼저 종이에 결과를 적고**, 그다음 직접 쳐서 저장하고 콘솔로 확인해요. 틀린 문제는 표시해 두고 1절 요약 표의 "배운 날"로 돌아가 다시 보세요.

## 오늘의 목표

> ⏱ [첫날 1교시] 강사 설명 3분

- [ ] 이벤트 리스너와 `async` 함수가 섞인 코드를 보고, 콘솔에 찍히는 **순서**를 실행 전에 적을 수 있다.
- [ ] "이벤트 → 상태 바꾸기 → 다시 그리기" 흐름으로 장바구니(담기·빼기·합계)를 만들 수 있다.
- [ ] 막히면 콘솔 오류·`console.log`·중단점으로 스스로 원인을 찾을 수 있다.

## 오늘 쓰는 말 (용어 사전)

> ⏱ [첫날 1교시] 강사 설명 5분

지금까지 배운 말을 다시 모았어요. 뜻이 흐릿한 말에 표시해 두세요.

| 용어 | 쉬운 뜻 | 배운 날 |
|---|---|---|
| DOM | 브라우저가 HTML로 만든 레이어 패널 같은 나무 구조 | Day 05 |
| `querySelector` / `querySelectorAll` | 요소 하나 / 여러 개 찾기 (못 찾으면 `null` / 빈 목록) | Day 05 |
| `textContent` / `innerHTML` | 글자만 넣기 / HTML로 해석해 넣기 (사용자 글자는 `textContent`) | Day 05 |
| `classList` · `hidden` | 클래스 붙이고 떼기 · 숨기기 | Day 05 |
| 이벤트 · `addEventListener` | 일어난 일 · "이 일이 일어나면 이 함수를 불러 줘" **예약** | Day 06 |
| `event.target` · `preventDefault()` | 실제로 누른 요소 · 기본 동작 막기 | Day 06 |
| 모듈 (`import` / `export`) | 파일을 나눠 내보내고 가져오기 | Day 07 |
| `fetch` · Promise | 파일 가져오기 · "나중에 줄게" 진동벨 | Day 07 |
| `async` / `await` | `await` = 결과가 올 때까지 **그 함수 안에서** 기다리기 | Day 07 |
| `try...catch` · `throw` | 해 보고 실패하면 받기 · 오류 던지기 | Day 07 |
| 상태 · `render` | 앱이 기억하는 값 · 상태를 보고 화면 다시 그리기 | Day 08 |
| `aria-expanded` · `<details>` · `<dialog>` | 펼침 상태 · JS 없는 아코디언 · 브라우저 모달 | 인터랙션 ①② |
| `validity` · `aria-invalid` | 브라우저 검사 결과 · 틀린 칸 표시 | 폼 검사 |
| 중단점 · `console.table` | 멈춰서 값 보기 · 배열을 표로 | 디버깅 |
| `error.message` | 오류 객체 안의 **메시지 글자**. `new Error('없는 파일')`이면 `'없는 파일'` (오늘 새로 꺼내 봐요) | 오늘 |

---

## 준비하기

> ⏱ [첫날 1교시] 강사 설명 총 3분 · 훈련생 실습 총 7분 (합계 10분)

1. `js-day08b` 폴더를 만들고 VS Code로 엽니다 (**File → Open Folder…**).
2. 강의 자료 `day08b-review/examples/`에서 아래를 **복사**합니다.
   - `style.css` — Day 08과 같은 상품 앱 공통 디자인
   - `cart.css` — 오늘 장바구니 모양 (공통 디자인은 그대로 두고, 더할 것만 따로 모은 파일)
   - `utils.js` — `formatPrice` 한 줄
   - `data` 폴더 (`products.json`), `images` 폴더 (상품 사진 8장)
3. 새 파일 네 개를 만듭니다: `quiz.html`, `quiz.js`(앞부분 문제), `index.html`, `main.js`(뒷부분 장바구니).

```
js-day08b/
├─ quiz.html    ← 직접 침 (손으로 풀기)
├─ quiz.js      ← 직접 침
├─ index.html   ← 직접 침 (장바구니 앱)
├─ main.js      ← 직접 침
├─ style.css    ← 복사
├─ cart.css     ← 복사
├─ utils.js     ← 복사
├─ data/products.json ← 복사
└─ images/      ← 폴더째 복사
```

---

> 🔴 여기부터 실습 과제까지 **따라 치기는 AI 없이** · 막히면 🟡 "정답 말고 **힌트만** 줘"

## 1. 한눈에 보는 Day 05~08 (개념 요약 표)

> ⏱ [첫날 1교시] 강사 설명 11분

문제를 풀기 전에 훑어보세요. (이 절은 **읽기만** 하세요.)

| 하고 싶은 일 | 코드 모양 | 배운 날 |
|---|---|---|
| 요소 찾기 | `document.querySelector('.cart-list')` | Day 05 |
| 새 요소 만들어 넣기 | `createElement('li')` → 내용 채우기 → `부모.append(자식)` | Day 05 |
| 배열을 화면 목록으로 | `목록.append(...배열.map((x) => 카드만들기(x)))` | Day 05 |
| 누르면 동작 | `버튼.addEventListener('click', () => { ... })` | Day 06 |
| 폼 제출 받기 | `form.addEventListener('submit', (event) => { event.preventDefault(); ... })` | Day 06 |
| 파일 나누기 | `export const ...` / `import { ... } from './utils.js'` | Day 07 |
| 데이터 받기 | `const response = await fetch(주소);` → `if (!response.ok) throw ...` → `await response.json()` | Day 07 |
| 실패 대비 | `try { ... } catch (error) { console.error(error); 화면 안내 }` | Day 07 |
| 앱 구조 | 상태(`let`) → 이벤트에서 상태 바꾸기 → `render()` | Day 08 |
| 바뀐 복사본 | `배열.map((x) => 조건 ? { ...x, 바꿀것: 값 } : x)` | Day 04·08 |
| 열고 닫는 UI | `aria-expanded`와 `hidden`을 같은 값으로 | 인터랙션 ① |
| 모달 | `dialog.showModal()` / `dialog.close()` | 인터랙션 ② |
| 폼 검사 | `input.validity.valueMissing` → 문구, `aria-invalid` | 폼 검사 |
| 고장 찾기 | 콘솔 오류 읽기 → 값 보기(`console.log`, 중단점) → Network | 디버깅 |

---

## 2. 손으로 풀기 — 실행 순서

> ⏱ [첫날 1~3교시] 강사 설명 총 5분 · 훈련생 실습 총 82분 (합계 87분)

### 개념 이해

⏱ 강사 설명 5분

JS는 위에서 아래로 실행되지만, **예외가 둘** 있어요. Figma 프로토타입으로 치면 둘 다 "트리거를 기다리는" 연결이에요.

| 예외 | 언제 실행되나 | 비유 |
|---|---|---|
| 이벤트 리스너 안의 함수 | 그 이벤트가 **일어날 때마다** (지금 바로 아니고) | On click 연결 — 누르기 전엔 아무 일 없음 |
| `async` 함수 안 `await` **아래** 줄 | 기다리던 결과가 **도착한 뒤** (그동안 함수 **밖**의 다음 줄이 먼저) | After delay — 기다리는 동안 다른 화면은 계속 |

### ✍️ 따라 치기 — Step 1. 문제 풀이 페이지 만들기

⏱ 훈련생 실습 14분

`quiz.html`에 칩니다.

```html
<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <title>JS 종합 복습 — 손으로 풀기</title>
</head>
```

이어서:

```html
<body>
  <h1>콘솔을 열어 보세요</h1>
  <button class="quiz-btn" type="button">눌러 보세요</button>
  <p class="quiz-text">처음 글자</p>

  <script type="module" src="quiz.js"></script>
</body>
</html>
```

`quiz.html`을 **Open with Live Server**로 열고 F12 → Console을 열어 두세요. 앞부분 Step은 모두 **`quiz.js` 맨 아래에 이어서** 칩니다.

### ✍️ 따라 치기 — Step 2. 이벤트는 예약이에요

⏱ 훈련생 실습 8분

`quiz.js`에 칩니다.

```js
console.log('A');
const quizButton = document.querySelector('.quiz-btn');
quizButton.addEventListener('click', () => {
  console.log('B');
});
console.log('C');
```

### 🤔 예상해 보기

⏱ 훈련생 실습 3분

저장하자마자 콘솔에 무엇이 어떤 순서로 나올까요? 그다음 버튼을 두 번 누르면요?

<details>
<summary>정답 보기</summary>

```
A
C
```
버튼을 누를 때마다 `B`가 하나씩 더 나와요(두 번이면 `B` 두 줄). 리스너 안의 함수는 **예약**만 해 두고, 클릭이 일어날 때 실행돼요(Day 06 1절).
</details>

### ✍️ 따라 치기 — Step 3. 글자와 클래스 바꾸기

⏱ 훈련생 실습 9분

`quiz.js` 맨 아래에 이어서 칩니다.

```js
const quizText = document.querySelector('.quiz-text');
quizText.textContent = '<b>할인</b> 중';
console.log(quizText.textContent);
quizText.innerHTML = '<b>할인</b> 중';
console.log(quizText.textContent);
console.log(quizText.classList.toggle('is-active'));
console.log(quizText.classList.toggle('is-active'));
```

### 🤔 예상해 보기

⏱ 훈련생 실습 3분

콘솔 네 줄과, 화면의 `처음 글자`가 마지막에 어떻게 보일지 적어 보세요.

<details>
<summary>정답 보기</summary>

```
<b>할인</b> 중
할인 중
true
false
```
- 첫 줄: `textContent`로 넣은 태그는 **그냥 글자**예요.
- 둘째 줄: `innerHTML`로 넣으면 진짜 `<b>` 태그가 생기고, `textContent`로 **읽으면** 태그를 뺀 글자만 나와요.
- `toggle`은 붙였으면 `true`, 뗐으면 `false`를 돌려줘요(Day 06 다크 모드, 인터랙션 ① 메뉴).
- 화면: **할인**(굵게) 중
</details>

### ✍️ 따라 치기 — Step 4. 상태를 여러 번 바꿔도

⏱ 훈련생 실습 9분

`quiz.js` 맨 아래에 이어서 칩니다.

```js
let count = 0;
function renderCount() {
  console.log(`render: ${count}`);
}
count = count + 1;
count = count + 1;
renderCount();
```

### 🤔 예상해 보기

⏱ 훈련생 실습 3분

`render:` 줄은 몇 번, 어떤 숫자로 나올까요?

<details>
<summary>정답 보기</summary>

`render: 2` **한 번**. 상태를 바꾸기만 하면 화면은 그대로예요. `render`를 **부른 그때의 상태**로 한 번 그려요. Day 08 Step 8 틀려 보기("상태를 바꿨으면 `render()`")와 같은 이야기예요.
</details>

### ✍️ 따라 치기 — Step 5. async 함수의 실행 순서

⏱ 훈련생 실습 10분

`quiz.js` 맨 아래에 이어서 칩니다. 오늘의 핵심 문제예요.

```js
console.log('1. 시작');
async function loadQuiz() {
  console.log('2. 불러오기 시작');
  const response = await fetch('./data/products.json');
  const data = await response.json();
  console.log('3. 받은 개수:', data.length);
}
loadQuiz();
console.log('4. 끝?');
```

### 🤔 예상해 보기

⏱ 훈련생 실습 3분

네 줄이 나와요. 숫자 순서대로 1, 2, 3, 4일까요? 먼저 적어 보세요.

<details>
<summary>정답 보기</summary>

```
1. 시작
2. 불러오기 시작
4. 끝?
3. 받은 개수: 8
```
- `loadQuiz()`를 부르면 함수 안으로 들어가 `2`를 찍어요. 여기까지는 보통 함수와 같아요.
- `await fetch(...)`에서 **이 함수만** 기다리기 시작하고, JS는 함수 **밖**으로 나와 다음 줄 `4`를 먼저 찍어요(진동벨을 받고 자리로 돌아간 것).
- 파일이 도착하면 함수 안으로 돌아와 `3`을 찍어요.
- 그래서 Day 07·08에서 화면을 그리는 `render()`를 `await` **아래**(함수 안)에 둔 거예요. 함수 밖 `loadProducts();` 아래에 `render()`를 두면, 데이터가 오기 **전**에 빈 배열로 그려 버려요.
</details>

### ✍️ 따라 치기 — Step 6. 없는 파일과 try...catch

⏱ 훈련생 실습 13분

`quiz.js` 맨 아래에 이어서 칩니다. 먼저 함수 앞부분:

```js
async function loadMissing() {
  try {
    const response = await fetch('./data/nothing.json');
    console.log('ok?', response.ok, response.status);
    if (!response.ok) {
      throw new Error('없는 파일');
    }
    console.log('여기는 나올까?');
```

바로 아래에 이어서:

```js
  } catch (error) {
    console.log('catch:', error.message);
  }
}
loadMissing();
```

### 🤔 예상해 보기

⏱ 훈련생 실습 3분

`ok?` 줄에는 무엇이 찍힐까요? `여기는 나올까?`는 나올까요?

<details>
<summary>정답 보기</summary>

```
ok? false 404
catch: 없는 파일
```
(그 위에 빨간 `404 (Not Found)` 줄도 하나 보여요. 브라우저가 알려 주는 요청 실패예요.)
- `fetch`는 404여도 **실패로 치지 않아요**(Day 07, MDN). 그래서 `response.ok`가 `false`인지 **직접** 확인해요.
- `throw`를 만나면 바로 `catch`로 건너뛰어서 `여기는 나올까?`는 **안 나와요.**
- `error.message`는 `new Error('...')` 괄호 안에 넣은 글자예요.
- Step 5의 `3. 받은 개수: 8`과 이 두 줄 중 **무엇이 먼저 나올지는 그때그때 달라요.** 둘 다 파일을 기다리는 중이라, 먼저 도착한 쪽이 먼저 찍혀요. 기다리는 일은 "누가 먼저 끝날지" 장담할 수 없다는 것도 기억해 두세요.
</details>

### 💥 일부러 틀려 보기

⏱ 훈련생 실습 4분

Step 5 함수 안의 `const data = await response.json();`에서 `await`를 지우고 저장해 보세요.

<details>
<summary>결과 보기</summary>

`3. 받은 개수: undefined` — 오류는 안 나요. `data`에 배열 대신 **Promise**(진동벨)가 들어갔고, Promise에는 `length`가 없어서 `undefined`예요. (JS 디버깅 연습 6절의 `products.filter is not a function`과 같은 실수예요. 이번엔 메서드를 부르지 않고 속성만 읽어서 오류 없이 `undefined`가 됐어요.) 다시 `await`를 붙여 두세요.
</details>

---

## 3. 작은 실습 — 장바구니 미니 앱

> ⏱ [첫날 3교시~둘째 날 2교시] 강사 설명 총 13분 · 훈련생 실습 총 147분 (합계 160분)

### 개념 이해

⏱ 강사 설명 4분

지금까지 배운 것을 한 앱에 모아요. 상품 목록은 Day 08처럼 `products.json`에서 받고, 장바구니는 JS 복습 ①에서 만든 **`{ productId, quantity }` 모양**으로 기억해요.

| 상태 | 처음 값 | 언제 바뀌나 |
|---|---|---|
| `products` | `[]` | 데이터를 받았을 때 (한 번) |
| `cartItems` | `[]` | `담기`, `빼기`를 누를 때 |

```
 [담기] click ─▶ addToCart(id) ─▶ cartItems = 새 배열 ─▶ renderCart() ─▶ 장바구니 화면
 [빼기] click ─▶ removeFromCart(id) ─┘
```

### ✍️ 따라 치기 — Step 7. 장바구니 앱 화면 만들기

⏱ 훈련생 실습 23분

`index.html`에 칩니다. CSS 파일이 **두 개**예요.

```html
<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>MY SHOP — 장바구니 미니 앱</title>
  <link rel="stylesheet" href="style.css">
  <link rel="stylesheet" href="cart.css">
</head>
```

이어서 헤더와 개수 문구:

```html
<body>
  <header class="header">
    <h1>MY SHOP</h1>
    <span class="cart-badge">장바구니 0</span>
  </header>

  <p class="result-count">불러오는 중...</p>
```

이어서 목록과 장바구니, 스크립트:

```html
  <div class="shop-layout">
    <ul class="product-list"></ul>

    <aside class="cart" aria-label="장바구니">
      <h2>장바구니</h2>
      <ul class="cart-list"></ul>
      <p class="cart-empty">장바구니가 비어 있어요.</p>
      <p class="cart-total"></p>
    </aside>
  </div>
```

마지막으로:

```html
  <script type="module" src="main.js"></script>
</body>
</html>
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

`index.html`을 Live Server로 열면 `MY SHOP`, 검은 `장바구니 0`, `불러오는 중...`, 흰 장바구니 상자(`장바구니가 비어 있어요.`)가 보여요. 창이 넓으면(1024px 이상) 장바구니가 오른쪽에, 좁으면 아래에 와요(`cart.css`의 그리드와 미디어쿼리).

### ✍️ 따라 치기 — Step 8. 상태와 화면 요소 준비하기

⏱ 훈련생 실습 11분

`main.js`에 칩니다.

```js
import { formatPrice } from './utils.js';

let products = [];
let cartItems = [];
```

바로 아래에 화면 요소 찾기:

```js
const countText = document.querySelector('.result-count');
const productList = document.querySelector('.product-list');
const cartList = document.querySelector('.cart-list');
const cartEmpty = document.querySelector('.cart-empty');
const cartTotal = document.querySelector('.cart-total');
const cartBadge = document.querySelector('.cart-badge');
```

### ✍️ 따라 치기 — Step 9. 담기 버튼이 있는 상품 카드

⏱ 훈련생 실습 24분

`main.js` 맨 아래에 이어서 칩니다. Day 05·08 카드 함수와 거의 같아요. **Day 08의 `createProductCard`를 복사해 와도 괜찮아요.** 대신 세 군데를 바꿔요: ① 분류(`category`) 줄 빼기 ② 좋아요 버튼 대신 **담기** 버튼 ③ 마지막 `append` 두 줄.

앞부분(이미지·정보 상자)은 Day 08과 같아요.

```js
function createProductCard(product) {
  const card = document.createElement('li');
  card.classList.add('product-card');
```

바로 아래에 이어서:

```js
  const image = document.createElement('img');
  image.classList.add('product-image');
  image.src = product.image;
  image.alt = product.name;

  const info = document.createElement('div');
  info.classList.add('product-info');
```

이어서 이름과 가격(분류 줄은 빼요):

```js
  const name = document.createElement('h2');
  name.classList.add('product-name');
  name.textContent = product.name;

  const price = document.createElement('p');
  price.classList.add('product-price');
  price.textContent = formatPrice(product.price);
```

이어서 **담기** 버튼과 마무리:

```js
  const addButton = document.createElement('button');
  addButton.classList.add('add-btn');
  addButton.type = 'button';
  addButton.textContent = '담기';
  addButton.addEventListener('click', () => {
    addToCart(product.id);
  });
```

바로 아래에 이어서:

```js
  info.append(name, price, addButton);
  card.append(image, info);
  return card;
}
```

| 코드 | 뜻 |
|---|---|
| `addToCart(product.id)` | 아직 안 만든 함수예요(Step 12). 버튼을 **누를 때** 불리니까 지금은 괜찮아요. 함수 선언식은 파일 아래쪽에 있어도 불러 쓸 수 있어요(Day 08 Step 6) |
| `info.append(name, price, addButton)` | 버튼을 정보 상자 **안** 가격 아래에 |

### ✍️ 따라 치기 — Step 10. 장바구니 줄 하나 만들기

⏱ 훈련생 실습 17분

`main.js` 맨 아래에 이어서 칩니다. 장바구니 한 줄(`li`)에 `린넨 셔츠 x 2 · 78,000원`과 **빼기** 버튼을 넣어요.

```js
function createCartLine(item) {
  const product = products.find((product) => product.id === item.productId);

  const line = document.createElement('li');
  line.classList.add('cart-line');

  const text = document.createElement('span');
  text.textContent = `${product.name} x ${item.quantity} · ${formatPrice(product.price * item.quantity)}`;
```

이어서 빼기 버튼과 마무리:

```js
  const removeButton = document.createElement('button');
  removeButton.classList.add('remove-btn');
  removeButton.type = 'button';
  removeButton.textContent = '빼기';
  removeButton.setAttribute('aria-label', `${product.name} 하나 빼기`);
  removeButton.addEventListener('click', () => {
    removeFromCart(item.productId);
  });
```

바로 아래에 이어서:

```js
  line.append(text, removeButton);
  return line;
}
```

| 코드 | 뜻 |
|---|---|
| `products.find(...)` | 장바구니에는 번호만 있으니 이름·가격은 **찾아서** 붙여요 (JS 복습 ① Step 9) |
| `aria-label` 에 상품 이름 | 버튼 글자 `빼기`만으로는 화면 읽기 프로그램 사용자가 **무엇을** 빼는지 몰라요 (Day 05 하트 버튼, 인터랙션 ②의 ‹ › 버튼과 같은 이유) |

### ✍️ 따라 치기 — Step 11. 목록은 한 번, 장바구니는 바뀔 때마다 그리기

⏱ 훈련생 실습 21분

`main.js` 맨 아래에 이어서 칩니다. 먼저 상품 목록 그리기와 합계 함수:

```js
function renderProducts() {
  productList.append(...products.map((product) => createProductCard(product)));
  countText.textContent = `${products.length}개 상품`;
}
```

바로 아래에 이어서:

```js
function getCartTotal() {
  let sum = 0;
  for (const item of cartItems) {
    const product = products.find((product) => product.id === item.productId);
    sum += product.price * item.quantity;
  }
  return sum;
}
```

이어서 장바구니 그리기:

```js
function renderCart() {
  cartList.innerHTML = '';
  cartList.append(...cartItems.map((item) => createCartLine(item)));
  cartEmpty.hidden = cartItems.length > 0;
  cartTotal.hidden = cartItems.length === 0;
```

바로 아래에 이어서:

```js
  let itemCount = 0;
  for (const item of cartItems) {
    itemCount += item.quantity;
  }
  cartBadge.textContent = `장바구니 ${itemCount}`;
```

이어서 합계 줄과 함수 마무리:

```js
  const subtotal = getCartTotal();
  const shippingFee = subtotal >= 50000 || subtotal === 0 ? 0 : 3000;
  cartTotal.textContent = `상품 ${formatPrice(subtotal)} + 배송비 ${formatPrice(shippingFee)} = ${formatPrice(subtotal + shippingFee)}`;
}
```

### 한 줄씩 뜯어보기

⏱ 강사 설명 6분

| 코드 | 뜻 |
|---|---|
| `renderProducts` / `renderCart` 둘로 나눔 | 상품 목록은 **안 바뀌어서** 처음에 한 번만. 매번 다시 그리면 방금 누른 `담기` 버튼이 **새 버튼으로 바뀌어** 키보드 포커스가 사라져요 |
| `cartTotal.hidden = cartItems.length === 0;` | 비었으면 합계 줄은 숨기기 |
| `itemCount += item.quantity` | 배지는 **줄 수**가 아니라 **수량의 합** (셔츠 2개 + 가방 1개 = 3) |
| `subtotal >= 50000 \|\| subtotal === 0 ? 0 : 3000` | `\|\|`가 먼저 계산돼요: "5만 원 이상**이거나** 비었으면" 0원, 아니면 3,000원 |

### 💡 왜 이렇게 쓸까?

⏱ 강사 설명 3분

Day 08은 `render()` 하나로 **전부** 다시 그렸어요. 간단하지만, 다시 그리면 안 되는 부분(포커스가 있는 버튼)까지 새로 만들어요. 오늘은 **바뀌는 부분만** 다시 그려요. React(Day 13~)는 이 "바뀐 부분만 고치기"를 **자동으로** 해 줘요. 그래서 오늘 이걸 직접 나눠 본 경험이 React를 이해하는 데 도움이 돼요.

### ✍️ 따라 치기 — Step 12. 담기 — 새 배열로 상태 바꾸기

⏱ 훈련생 실습 12분

`main.js` 맨 아래에 이어서 칩니다. JS 복습 ① 도전 과제의 `addToCart`와 같은 생각이에요.

```js
function addToCart(productId) {
  const existing = cartItems.find((item) => item.productId === productId);
```

바로 아래에 이어서:

```js
  if (existing !== undefined) {
    cartItems = cartItems.map((item) =>
      item.productId === productId ? { ...item, quantity: item.quantity + 1 } : item
    );
  } else {
    cartItems = [...cartItems, { productId: productId, quantity: 1 }];
  }
  renderCart();
}
```

### ✍️ 따라 치기 — Step 13. 빼기 — 0개가 되면 줄 지우기

⏱ 훈련생 실습 9분

`main.js` 맨 아래에 이어서 칩니다.

```js
function removeFromCart(productId) {
  cartItems = cartItems
    .map((item) => (item.productId === productId ? { ...item, quantity: item.quantity - 1 } : item))
    .filter((item) => item.quantity > 0);
  renderCart();
}
```

| 코드 | 뜻 |
|---|---|
| `.map(...)` 다음 줄 `.filter(...)` | 메서드 이어 쓰기(JS 복습 ①). ① 그 줄만 수량 −1 → ② 0개가 된 줄은 **걸러서 없애기** |
| `(조건 ? A : B)` 를 괄호로 감쌈 | 한 줄이 길어서 읽기 쉽게 묶었어요. 없어도 결과는 같아요 |

### ✍️ 따라 치기 — Step 14. 데이터 불러와서 시작하기

⏱ 훈련생 실습 15분

`main.js` 맨 아래에 이어서 칩니다. Day 08 Step 5와 같고, 받은 뒤 **두 함수**를 불러요.

```js
async function loadProducts() {
  try {
    const response = await fetch('./data/products.json');
    if (!response.ok) {
      throw new Error(`상품을 불러오지 못했어요 (상태 코드 ${response.status})`);
    }
    products = await response.json();
    renderProducts();
    renderCart();
```

바로 아래에 이어서:

```js
  } catch (error) {
    console.error(error);
    countText.textContent = '상품을 불러오지 못했어요. 잠시 후 다시 시도해 주세요.';
  }
}

loadProducts();
```

### 🤔 예상해 보기

⏱ 훈련생 실습 2분

`린넨 셔츠`의 `담기`를 두 번, `미니 크로스백`의 `담기`를 한 번 누르면 배지와 합계 줄은 어떻게 될까요? 그다음 `린넨 셔츠`의 `빼기`를 두 번 누르면요?

### 🔍 결과 확인

⏱ 훈련생 실습 3분

- 처음: 카드 8장, `8개 상품`, `장바구니 0`, `장바구니가 비어 있어요.`
- 셔츠 담기 2번 + 크로스백 담기 1번:
  ```
  린넨 셔츠 x 2 · 78,000원        [빼기]
  미니 크로스백 x 1 · 35,000원     [빼기]
  상품 113,000원 + 배송비 0원 = 113,000원
  ```
  배지는 `장바구니 3`.
- 셔츠 빼기 2번: 셔츠 줄이 **사라지고** `미니 크로스백 x 1 · 35,000원`, `상품 35,000원 + 배송비 3,000원 = 38,000원`, `장바구니 1`.
- Tab 키로 `담기` 버튼까지 가서 Enter를 여러 번 눌러 보세요. 포커스가 **그 버튼에 그대로** 남아 있어요(목록을 다시 그리지 않으니까요).

### 💥 일부러 틀려 보기

⏱ 훈련생 실습 4분

Step 13의 `.filter((item) => item.quantity > 0)` 줄을 지우고(바로 위 줄 끝에 `;`를 붙여서) 저장한 뒤, 셔츠를 담고 빼 보세요. → `린넨 셔츠 x 0 · 0원` 같은 **0개짜리 줄**이 남고, 배지는 `장바구니 0`인데 `장바구니가 비어 있어요.`는 안 나와요(`cartItems.length`는 1이니까요). 오류가 안 나는 버그는 이렇게 **화면에서 이상한 점**을 찾아야 해요. JS 디버깅 연습에서 배운 대로 `renderCart` 안에 `console.table(cartItems);`를 넣어 보면 `quantity`가 `0`인 줄이 표에 보여요. 확인했으면 `filter` 줄을 되돌리고 `console.table` 줄은 지우세요.

### 🔧 바꿔보기

⏱ 훈련생 실습 4분

- Step 11의 `subtotal >= 50000`에서 50000을 **100000**으로 고치면? → 셔츠 2개 + 크로스백 1개(113,000원)는 그대로 무료, 셔츠 2개만(78,000원)이면 `배송비 3,000원`. 확인했으면 50000으로 돌려 두세요.
- Step 10의 `` `${product.name} x ${item.quantity} · ...` ``에서 ` x `를 ` × `로 바꿔 보세요. 화면 문구는 디자인이에요. 마음에 드는 쪽으로 두세요.

---

## 실습 과제

> ⏱ [둘째 날 2~4교시] 훈련생 실습 103분

### 기본 과제 — 장바구니 완성하기

⏱ 훈련생 실습 65분

> 🔴 **AI 없이** 해요 · 막히면 🟡 "정답 말고 **힌트만** 줘"

강의 자료 `day08b-review/exercises/` 폴더를 VS Code로 열고 **`index.html`을 Live Server로** 엽니다. `exercise.js`에는 카드 만들기·장바구니 줄 만들기·상품 목록 그리기·불러오기가 **미리 들어 있어요.** TODO 5개를 채워 장바구니를 완성하세요. (화면에는 `장바구니 비우기` 버튼이 하나 더 있어요.)
`// TODO` 줄은 지우지 말고 **그 아래 빈 줄에** 코드를 치세요.

> 처음 열면 카드는 보이는데 `상품을 불러오지 못했어요...`가 뜨고, 콘솔에 `ReferenceError: renderCart is not defined`가 보여요. 아직 `renderCart`를 안 만들어서 그래요. TODO 2까지 채우면 사라져요.

할 일 요약:
1. `getCartTotal()` — 합계 숫자 돌려주기
2. `renderCart()` — 줄 목록, 비었을 때 문구, 배지(수량 합), 합계 줄
3. `addToCart(productId)` — 새 배열로 담기
4. `removeFromCart(productId)` — 새 배열로 빼기, 0개 줄 없애기
5. `장바구니 비우기` 버튼

### 도전 과제 — 더 친절한 장바구니

⏱ 훈련생 실습 18분

> 🟢 **AI 써도 돼요** — 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 해요

`exercises/challenge.html`을 Live Server로 열고 `exercises/challenge.js`에 직접 설계해 보세요. (힌트만 있어요!) 먼저 **기본 과제를 끝낸 `exercise.js` 내용을 전부 `challenge.js`에 복사**해서 시작해요.
- `무료 배송까지 11,000원 남았어요` 안내 (0원보다 크고 5만 원보다 작을 때만)
- 장바구니 줄마다 `+` 버튼 (`addToCart` 다시 쓰기)
- `장바구니 비우기`를 누르면 `<dialog>` 확인 창을 띄우고, **비우기**를 눌렀을 때만 비우기 (`<form method="dialog">`, `close` 이벤트, `returnValue`)

정답은 `solutions/` 폴더에 있어요. **먼저 스스로 끝까지 해 본 다음** 비교하세요.

### 🤖 AI 실무 — 실행 순서 문제 — AI와 내 답 비교

⏱ 훈련생 실습 20분

> 🟢 **AI 써요** — 이 회차의 🔴 과제(따라 치기·기본 과제·AI 코드 다루기)를 **AI 없이** 끝낸 뒤에 해요. 일하는 순서는 [AI 실무 7단계](../../docs/AI-실무-설계.md#ai-실무-7단계) 그대로예요. [로드맵](../../docs/AI-실무-설계.md#2-여섯-단계-로드맵)에서는 **2단계 · AI와 짝 디버깅** 이에요.

| 도구 | AI 역할 | 오늘 익히는 실무 기술 |
|---|---|---|
| Claude · ChatGPT · Gemini 중 하나 (무료 플랜 가능) | 튜터 | AI 답도 **실행으로 판정** |

1. **맥락 주기**: 오늘 손으로 푼 실행 순서 문제 하나를 줘요.
2. **요청(사양)**: 아래를 붙여 넣고 `[ ]` 를 내 내용으로 채워요.

```text
이 코드가 출력하는 순서와 이유를 설명해 줘.
[코드]
```

3. **검증**: 내 답 · AI 답 · 실제 실행 결과를 표로 비교해요.
4. **기록**: AI 사용 기록 3칸(맡긴 것 / 내가 고친 것 / 한 줄씩 설명할 수 있나?)을 채워요.

---

## AI 코드 다루기

> ⏱ [둘째 날 4교시] 강사 설명 총 2분 · 훈련생 실습 총 3분 (합계 5분)

> 🤖 **AI 사용**: 이 과제는 🔴 **AI 없이** 해요. 오늘은 AI 를 *쓰는* 게 아니라, AI 가 만든 코드를 **판단하는** 연습이에요.

AI 에게 "상품 목록을 그리고 합계를 보여 줘. 싼 순서 / 원래 순서 버튼도 만들어 줘"라고 시킨 **것처럼 꾸민** 코드예요. 겉으로는 멀쩡해 보이지만 **틀린 곳이 4군데** 있어요. (어디인지는 비밀이에요!)

`exercises/ai-draft/` 폴더를 VS Code 로 열고 `index.html` 을 Live Server 로 엽니다. 코드는 `draft.js` 예요. 아래 네 단계를 **순서대로** 해요.

1. **예상** — 실행하기 **전에** `draft.js` 를 읽고, 화면과 콘솔에 무엇이 나올지 공책에 적어요.
2. **찾기** — 실행해서 예상과 달랐던 곳, 읽다가 이상했던 곳에 표시해요.
3. **고치기** — 한 군데씩 고치고 새로고침해요. 고치면 **다음 오류**가 나타날 수 있어요.
4. **설명** — 고친 줄마다 아래 표에 **한 줄**씩 적어요. 설명이 안 되면 아직 내 것이 아니에요.

| 줄 | 무엇이 틀렸나 | 어떻게 고쳤나 | 왜 |
|---|---|---|---|
| | | | |
| | | | |
| | | | |
| | | | |

정답과 설명은 `solutions/ai-draft/` (`정답.md`, 고친 `draft.js`)에 있어요. **끝까지 해 본 다음** 비교하세요. 오류 메시지가 알려 주지 않는 틀린 곳도 있으니, 화면의 결과를 꼭 눈으로 확인해요.

---

## 자주 나는 오류

> ⏱ [둘째 날 4교시] 강사 설명 8분

| 증상 (콘솔 메시지) | 원인 | 해결 |
|---|---|---|
| `TypeError: Cannot read properties of undefined (reading 'name')` (장바구니를 그릴 때) | `products.find`가 못 찾음 — `item.productId`를 `item.id`로 쓰는 등 이름이 섞임 | 장바구니 줄은 `productId`, 상품은 `id`. `console.table(cartItems)`로 모양 확인 |
| `ReferenceError: renderCart is not defined` (`catch`가 찍음) + `상품을 불러오지 못했어요` | 함수 이름 오타 또는 아직 안 만듦 | 함수 이름 철자, 만들었는지 확인 |
| 담기를 눌러도 화면이 안 바뀜 (콘솔에 `cartItems`는 바뀜) | 상태만 바꾸고 `renderCart()`를 안 부름 | 상태를 바꾼 함수 끝에 `renderCart();` |
| 담기를 누를 때마다 상품 카드가 8장씩 늘어남 | 장바구니를 바꿀 때마다 `renderProducts()`도 부름 (목록을 비우지 않고 또 넣음) | 상품 목록은 `loadProducts`에서 **한 번만** |
| 같은 상품을 담으면 줄이 하나 더 생김 (`린넨 셔츠 x 1`이 두 줄) | `addToCart`에서 이미 있는지(`find`) 확인을 안 함 | `existing !== undefined`면 `map`으로 수량만 + 1 |
| `x 0` 줄이 남음 | 빼기에서 `filter`를 빠뜨림 | `.filter((item) => item.quantity > 0)` |
| `3. 받은 개수: undefined`, `products.map is not a function` 등 | `await` 빠뜨림 | `await response.json()` |
| 배지가 `장바구니 2`인데 물건은 3개 | `cartItems.length`(줄 수)를 씀 | 수량을 더해서 세기 |

## 오늘의 체크리스트

> ⏱ [둘째 날 4교시] 훈련생 실습 5분

- [ ] 이벤트 리스너 안의 코드가 **언제** 실행되는지 설명할 수 있다
- [ ] `async` 함수에서 `await` 아래 줄이 함수 밖 코드보다 **늦게** 실행되는 이유를 말할 수 있다
- [ ] `fetch`는 404여도 실패가 아니라서 `response.ok`를 확인한다
- [ ] 장바구니를 `{ productId, quantity }` 배열로 기억하고, 담기·빼기를 **새 배열**로 만들 수 있다
- [ ] 다시 그릴 부분(장바구니)과 한 번만 그릴 부분(상품 목록)을 나눌 수 있다
- [ ] 막히면 오류 읽기 → 값 보기 순서로 원인을 찾았다

## 다음 시간 예고

> ⏱ [둘째 날 4교시] 강사 설명 3분

다음 시간은 **JS 마무리 실습**이에요. 퍼블리싱 실습(W18~W20)에서 만든 반응형 페이지를 다시 열어, 지금까지 배운 **모바일 메뉴·슬라이드·모달**을 붙여 진짜로 **움직이는 페이지**로 완성해요. 오늘 정리한 "이벤트 → 상태 → 다시 그리기"와 접근성 체크(`aria-expanded`, 키보드, 멈춤 버튼)를 그대로 가져가세요.
