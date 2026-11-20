# Day 08. 종합 실습 — 상품 카드 목록 앱

> 📅 과정 81~82일차 · [218일 목차](../../README.md)

> 🤖 **AI 사용**: 🔴 따라 치기·실습 과제는 **AI 없이** · 🟡 막히면 "정답 코드 말고 **힌트만** 줘"로 묻기 · 🟢 도전 과제는 AI를 써도 돼요. 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 내 것이에요 ([왜?](../../00-web/w01-start/README.md#ai를-쓰는-규칙))

> ⏱ **수업 시간**(예정): 이 회차는 **이틀**이에요(하루 4교시, 교시마다 수업 50분 + 쉬는 시간 10분). 강사 설명 총 96분 · 훈련생 실습 총 304분 = 수업 400분. 어느 날 몇 교시에 하는지는 절 제목 아래 `[첫날 N교시]` 를 보세요. 늦어져도 괜찮아요 — 기본 과제까지가 목표예요

> Day 05~07에서 배운 것(DOM, 이벤트, 모듈, fetch)을 모두 모아 **진짜 쇼핑 앱 화면**을 만듭니다.
> 검색창에 글자를 치면 카드가 걸러지고, 카테고리 버튼을 누르면 그 상품만, 하트를 누르면 ♡ ↔ ♥.
> 오늘의 핵심 한 문장: **"이벤트가 일어나면 → 상태(변수)만 바꾸고 → `render()`로 화면을 다시 그린다."**

> ✍️ **오늘의 약속**: 코드는 복사하지 말고 **직접 쳐 보세요.** 오타가 나고 그걸 고치는 과정이 공부입니다.
> 막히면 `examples/` 폴더의 완성본과 **한 줄씩** 비교해 보세요.

> ⚠️ Day 07처럼 오늘도 **반드시 Live Server로** 엽니다. (`import`와 `fetch`를 써요)

## 오늘의 목표

> ⏱ [첫날 1교시] 강사 설명 3분

- [ ] 앱이 기억할 값(상품 목록, 검색어, 선택 카테고리)을 **상태 변수**로 정하고 설명할 수 있다.
- [ ] 상태를 보고 화면 전체를 다시 그리는 `render()` 함수를 만들 수 있다.
- [ ] 검색·카테고리·좋아요 이벤트를 "상태 바꾸기 → `render()`" 순서로 연결할 수 있다.

## 오늘 쓰는 말 (용어 사전)

> ⏱ [첫날 1교시] 강사 설명 5분

| 용어 | 쉬운 뜻 |
|---|---|
| 상태 (State, 스테이트) | 앱이 **지금 기억하고 있는 값**. 오늘은 `products`, `searchText`, `selectedCategory` 세 개. Figma로 치면 컴포넌트의 **현재 Variant 값** |
| `render` (렌더) | "그리다". 오늘 만드는 `render()` 함수는 **상태를 보고 화면을 처음부터 다시 그린다** |
| 단방향 흐름 | 이벤트 → 상태 → 화면, **한 방향으로만** 흐르게 하는 규칙. 화면을 직접 고치지 않는다 |
| 필터링 (Filtering) | 조건에 맞는 것만 **거르기**. `filter` (Day 04) |
| `includes` (인클루즈) | 글자 안에 다른 글자가 **들어 있으면** `true` (Day 04) |
| `trim` (트림) | 글자 **앞뒤 빈칸 잘라내기**. `'  셔츠 '.trim()` → `'셔츠'` |
| 불변 업데이트 | 원래 객체를 고치지 않고 **바뀐 복사본**을 새로 만들어 바꾸는 방식. `{ ...product, liked: true }` (Day 04) |

---

## 준비하기

> ⏱ [첫날 1교시] 강사 설명 총 4분 · 훈련생 실습 총 8분 (합계 12분)

1. `js-day08` 폴더를 만들고 VS Code로 엽니다 (**File → Open Folder…**).
2. `js-day08` 안에 **`data` 폴더**를 새로 만듭니다. (파일이 많아지니 데이터는 따로 모아 둬요)
3. 강의 자료 `day08-product-app/examples/`에서 복사합니다.
   - `style.css` → `js-day08/style.css` (Day 05·07과 같은 공통 디자인)
   - `data/products.json` → `js-day08/data/products.json`
   - `images` 폴더 → `js-day08/images` (상품 사진 8장, 폴더째)
4. 새 파일 `index.html`, `main.js`, `utils.js`를 만듭니다.

```
js-day08/
├─ index.html          ← 직접 침
├─ main.js             ← 직접 침 (앱 전체)
├─ utils.js            ← 직접 침 (formatPrice 한 줄)
├─ style.css           ← 복사
├─ images/             ← 폴더째 복사 (index.html 바로 옆!)
│  ├─ shirt.jpg
│  └─ ... (모두 8장)
└─ data/
   └─ products.json    ← 복사
```

> 📁 `images` 폴더는 `data` 폴더 **안이 아니라** `index.html` 바로 옆이에요. `products.json`이 `data` 안에 있어도, 사진 주소 `images/shirt.jpg`는 **HTML 페이지(`index.html`) 위치 기준**으로 찾거든요(Day 05·07과 같아요).

> 📌 경로는 모두 **상대 경로**(`style.css`, `main.js`, `./data/products.json`, `images/shirt.jpg`)로 써요. `/style.css`처럼 `/`로 시작하는 경로는 쓰지 않아요. Day 10에 이 앱을 GitHub Pages에 올릴 때, `/`로 시작하는 경로는 엉뚱한 곳을 가리켜서 화면이 깨지거든요.

`utils.js`에는 Day 07에서 만든 그 한 줄을 칩니다.

```js
export const formatPrice = (price) => `${price.toLocaleString('ko-KR')}원`;
```

---

> 🔴 여기부터 실습 과제까지 **따라 치기는 AI 없이** · 막히면 🟡 "정답 말고 **힌트만** 줘"

## 1. 화면 뼈대 — 공통 화면 구조

> ⏱ [첫날 1~2교시] 강사 설명 총 9분 · 훈련생 실습 총 25분 (합계 34분)

### 개념 이해

⏱ 강사 설명 4분

오늘 화면은 강의 전체가 함께 쓰는 **상품 앱 화면 구조**를 그대로 써요. 클래스 이름 하나하나가 `style.css`와 맞춰져 있고, Day 16에 React로 다시 만들 때도 **같은 클래스 이름**을 써서 CSS를 그대로 재사용해요. 그러니 클래스 이름은 **글자 하나도 바꾸지 마세요.**

> 💡 머리글(`.header`)·검색창(`.search`)·상품 목록(`.product-list`)·개수(`.result-count`)는 W04~W05에서 직접 마크업하고 W06~W12에서 꾸민 MY SHOP 화면과 같은 이름표예요. 그때 "JS 단원에서 이 이름으로 찾아요"라고 했던 곳을 오늘 정말로 JS가 찾아 써요. (상품 이름이 `h3` 가 아니라 `h2` 인 까닭은 W04에서 본 것처럼, 오늘 화면에는 '전체 상품' 제목이 없기 때문이에요.)

### ✍️ 따라 치기 — Step 1. 화면 뼈대 만들기

⏱ 훈련생 실습 23분

`index.html`에 칩니다. 먼저 머리와 헤더:

```html
<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <title>MY SHOP — 상품 카드 목록 앱</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <header class="header">
    <h1>MY SHOP</h1>
    <input class="search" type="text" placeholder="상품 이름 검색">
  </header>
```

`</header>` 바로 아래에 카테고리 버튼:

```html
  <nav class="filters">
    <button class="filter-btn is-active" type="button">전체</button>
    <button class="filter-btn" type="button">상의</button>
    <button class="filter-btn" type="button">하의</button>
    <button class="filter-btn" type="button">신발</button>
    <button class="filter-btn" type="button">가방</button>
  </nav>
```

`</nav>` 바로 아래에 나머지:

```html
  <p class="result-count">불러오는 중...</p>
  <ul class="product-list"></ul>
  <p class="empty" hidden>조건에 맞는 상품이 없어요.</p>

  <script type="module" src="main.js"></script>
</body>
</html>
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

Live Server로 열면 헤더(MY SHOP + 검색창), 버튼 5개, `불러오는 중...`만 보여요. 카드는 아직 없어요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 5분

| 코드 | 뜻 |
|---|---|
| `<ul class="product-list"></ul>` (비어 있음) | 카드는 JS의 `render()`가 채워요 |
| `class="empty" hidden` | "없어요" 문구는 처음엔 숨겨 두고, 거른 결과가 0개일 때만 `render()`가 보여 줘요 |
| `불러오는 중...` | 데이터가 오기 전 잠깐 보이는 문구. 데이터가 오면 `8개 상품`으로 바뀌어요 |
| `type="module"` | `main.js`에서 `import`를 쓰니까 (Day 07) |

---

## 2. 상태 — 앱이 기억해야 할 것

> ⏱ [첫날 2교시] 강사 설명 총 10분 · 훈련생 실습 총 11분 (합계 21분)

### 개념 이해

⏱ 강사 설명 6분

Figma에서 버튼 컴포넌트를 만들 때 먼저 **속성(Property)** 을 정하죠: `State = Default | Hover | Pressed`. 화면은 그 속성 값에 따라 정해져요.

앱도 똑같아요. 먼저 "이 화면이 **기억해야 할 값**이 뭐지?"를 정합니다. 이걸 **상태(state)** 라고 해요.

| 상태 변수 | 처음 값 | 언제 바뀌나 |
|---|---|---|
| `products` | `[]` (빈 배열) | `products.json`을 받았을 때, 하트를 눌렀을 때 |
| `searchText` | `''` (빈 글자) | 검색창에 글자를 칠 때 |
| `selectedCategory` | `'전체'` | 카테고리 버튼을 누를 때 |

화면에 보이는 것(카드 몇 장, 개수 문구, 검은 버튼, "없어요" 문구)은 전부 이 세 값으로 **계산할 수 있어요.** 그래서 화면 자체를 기억할 필요가 없어요.

### ✍️ 따라 치기 — Step 2. 상태 변수 만들기

⏱ 훈련생 실습 11분

`main.js`에 칩니다. `import`는 맨 위에.

```js
import { formatPrice } from './utils.js';

let products = [];
let searchText = '';
let selectedCategory = '전체';
```

바로 아래에 화면 요소 찾기:

```js
const searchInput = document.querySelector('.search');
const filterButtons = document.querySelectorAll('.filter-btn');
const countText = document.querySelector('.result-count');
const productList = document.querySelector('.product-list');
const emptyMessage = document.querySelector('.empty');
```

### 한 줄씩 뜯어보기

⏱ 강사 설명 4분

| 코드 | 뜻 |
|---|---|
| `let` (상태 세 개) | 앱을 쓰는 동안 **바뀌는 값**이라 `let` |
| `const` (화면 요소) | 요소를 찾아 담는 상자는 다시 담을 일이 없어서 `const` |

---

## 3. 카드 함수 — Day 05·07 그대로

> ⏱ [첫날 2교시] 훈련생 실습 14분

### ✍️ 따라 치기 — Step 3. 카드 함수 만들기

⏱ 훈련생 실습 11분

`main.js` 맨 아래에 이어서, Day 07 `card.js`의 `createProductCard` 함수를 씁니다. **Day 05·07에서 두 번 쳐 본 함수라서 여러분의 Day 07 `card.js`에서 복사해 와도 돼요.** 단 두 가지를 바꿔요.
- 맨 위 `import { formatPrice } ...` 줄은 **가져오지 않아요** (Step 2에서 이미 했어요).
- `export default function`에서 **`export default `를 지워** 그냥 `function createProductCard(product) {`로 시작해요.

> ⚠️ 아래 코드 블록은 **그대로 치지 말고 모양만 보세요.** `// ... Day 05 Step 9~11과 같은 내용 ...` 줄 자리에는 이미지·상품 정보·좋아요 버튼을 만드는 줄들이 **실제로 들어가야** 해요. Day 07 `card.js` 가 없거나 다르게 쳤다면, 이 회차 `examples/main.js` 에서 `createProductCard` 함수를 복사해 써도 돼요.

```js
function createProductCard(product) {
  const card = document.createElement('li');
  card.classList.add('product-card');
  // ... Day 05 Step 9~11과 같은 내용 (이미지, 정보, 좋아요 버튼) ...
  card.append(image, info, likeButton);
  return card;
}
```

전체 모습이 헷갈리면 `examples/main.js`의 `Step 3` 부분과 비교하세요. (`likeButton.addEventListener` 세 줄은 Step 9에서 추가하는 거라 지금은 없어도 돼요.)

### 🔍 결과 확인

⏱ 훈련생 실습 3분

아직 화면은 그대로예요(함수를 부르는 곳이 없으니까요). 대신 함수 안에 `const image = ...`, `const info = ...`, `const likeButton = ...`을 만드는 줄이 **모두** 있는지 눈으로 확인하세요. 빠지면 Step 5에서 `image is not defined` 같은 오류가 나요.

---

## 4. render — 상태를 보고 화면 전체를 다시 그리기

> ⏱ [첫날 2~3교시] 강사 설명 총 9분 · 훈련생 실습 총 11분 (합계 20분)

### 개념 이해

⏱ 강사 설명 3분

`render()`는 **"지금 상태를 보고 화면을 처음부터 다시 그리는"** 함수예요. 화면을 조금씩 고치지 않고 **통째로 다시** 그려요.

```
render() 가 하는 일
 1) 목록 비우기 → 보여 줄 상품으로 카드 다시 만들어 넣기
 2) 개수 문구 쓰기, 0개면 "없어요" 보이기
 3) (Step 8에서) 선택한 카테고리 버튼만 검게
```

Figma 프로토타입에서 Variant가 바뀌면 그 컴포넌트가 **새 모양으로 통째로 바뀌는** 것과 같아요. "어디를 어떻게 고칠까"를 고민할 필요 없이, 상태만 맞으면 화면도 맞아요.

### ✍️ 따라 치기 — Step 4. render 함수 만들기

⏱ 훈련생 실습 11분

`main.js` 맨 아래에 이어서 칩니다.

```js
function render() {
  const visibleProducts = products;

  productList.innerHTML = '';
  const cards = visibleProducts.map((product) => createProductCard(product));
  productList.append(...cards);

  countText.textContent = `${visibleProducts.length}개 상품`;
  emptyMessage.hidden = visibleProducts.length > 0;
}
```

### 한 줄씩 뜯어보기

⏱ 강사 설명 6분

| 코드 | 뜻 |
|---|---|
| `const visibleProducts = products;` | 화면에 **보여 줄** 상품들. 지금은 전부, Step 6에서 거르도록 바꿔요 |
| `productList.innerHTML = '';` | 목록을 **비우기**. 안 비우면 그릴 때마다 카드가 계속 쌓여요. 빈 글자라 XSS 걱정 없어요 |
| `map(...)` + `append(...cards)` | Day 05 Step 12와 같아요 |
| `emptyMessage.hidden = visibleProducts.length > 0;` | 1개 이상이면 `true`(숨김), 0개면 `false`(보임) |

아직 화면은 그대로예요. `render()`를 **부르는** 곳이 없으니까요. 다음 Step에서 데이터를 받자마자 불러요.

---

## 5. 데이터 불러오기 — 상태를 채우고 처음 그리기

> ⏱ [첫날 3교시] 강사 설명 총 6분 · 훈련생 실습 총 21분 (합계 27분)

### ✍️ 따라 치기 — Step 5. 데이터 불러와서 처음 그리기

⏱ 훈련생 실습 15분

`main.js` 맨 아래에 이어서 칩니다. Day 07 Step 9와 거의 같아요. 다른 점: 받은 배열을 **상태 `products`에 넣고** `render()`를 불러요. 코드 블록 **두 개를 다 친 다음에** 저장하세요. (첫 블록만 치고 저장하면 `{`가 안 닫혀서 `SyntaxError: Unexpected end of input`이 나고 화면이 멈춰요.)

```js
async function loadProducts() {
  try {
    const response = await fetch('./data/products.json');
    if (!response.ok) {
      throw new Error(`상품을 불러오지 못했어요 (상태 코드 ${response.status})`);
    }
    products = await response.json();
    render();
```

바로 아래에 이어서 `catch`와 함수 부르기:

```js
  } catch (error) {
    console.error(error);
    countText.textContent = '상품을 불러오지 못했어요. 잠시 후 다시 시도해 주세요.';
  }
}

loadProducts();
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

카드 **8장**과 `8개 상품`! (Day 07 화면과 같아요.) 사진 자리에 상품 이름 글자만 보이면 `images` 폴더가 `index.html` 바로 옆에 있는지 확인하세요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 6분

| 코드 | 뜻 |
|---|---|
| `'./data/products.json'` | `data` 폴더 안의 파일. 앞의 `./`는 "지금 HTML과 같은 위치에서 출발" |
| `products = await response.json();` | **상태 바꾸기** (`let`이라 다시 넣을 수 있어요. `const`/`let`은 다시 쓰지 않아요) |
| `render();` | 바뀐 상태로 **그리기** |

> ⚠️ `render()`도 `try` 안에서 불려요. 그래서 처음 그릴 때 `render()`나 카드 함수 안에서 오타로 오류가 나도 화면에는 `상품을 불러오지 못했어요...`가 떠요. 이 문구가 보이면 파일 이름만 보지 말고 콘솔에 찍힌 **오류 이름과 줄 번호**를 읽으세요(Day 07 7절).

### 💥 일부러 틀려 보기

⏱ 훈련생 실습 4분

Step 5의 `products = await response.json();`을 `let products = await response.json();`으로 바꿔 보세요. 오류는 없는데 화면이 `0개 상품` + `조건에 맞는 상품이 없어요.`가 돼요.
- `let`을 붙이면 함수 **안에** 같은 이름의 **새 상자**가 생겨요(스코프, Day 03). 데이터는 그 새 상자에 들어가고, `render()`가 보는 바깥 `products`는 여전히 빈 배열 `[]`이에요.
- 상태는 **바깥에 하나만** 있어야 해요. 다시 `let`을 지워 두세요.

---

## 6. 거르기 — 보여 줄 상품 계산하기

> ⏱ [첫날 3~4교시] 강사 설명 총 5분 · 훈련생 실습 총 17분 (합계 22분)

### 개념 이해

⏱ 강사 설명 5분

보여 줄 상품은 상태 세 개로 **계산**돼요. 두 조건을 **모두**(`&&`) 만족해야 보여요.

| 조건 | 코드 | 예 |
|---|---|---|
| 카테고리가 맞다 | `selectedCategory === '전체' \|\| product.category === selectedCategory` | `'전체'`면 무조건 통과 |
| 이름에 검색어가 있다 | `product.name.includes(searchText)` | `'캔버스 토트백'.includes('캔버스')` → `true` |

> 💡 검색어가 빈 글자(`''`)면 `includes('')`는 **항상 `true`** 예요. 그래서 검색창이 비어 있으면 전부 보여요. 따로 처리할 필요가 없어요.

### ✍️ 따라 치기 — Step 6. 조건에 맞는 상품만 고르기

⏱ 훈련생 실습 11분

`main.js` 맨 아래(`loadProducts();` 아래)에 이어서 칩니다.

```js
function getVisibleProducts() {
  return products.filter((product) => {
    const matchCategory = selectedCategory === '전체' || product.category === selectedCategory;
    const matchSearch = product.name.includes(searchText);
    return matchCategory && matchSearch;
  });
}
```

그리고 Step 4 `render` 함수의 **첫 줄**을 고칩니다.

```js
function render() {
  const visibleProducts = getVisibleProducts(); // ← products 를 getVisibleProducts() 로
```

> `getVisibleProducts`를 `render`보다 아래에 써도 괜찮아요. `function`으로 만든 함수는 파일 어디에 있든 부를 수 있어요. 그리고 `render()`가 실제로 불리는 건 데이터가 도착한 **나중**이에요.

### 🤔 예상해 보기

⏱ 훈련생 실습 3분

Step 2의 `let selectedCategory = '전체';`에서 `'전체'`를 `'신발'`로 고치고 저장하면 화면이 어떻게 될까요? 또, `let searchText = '';`를 `let searchText = '캔버스';`로 **함께** 고치면요?

### 🔍 결과 확인

⏱ 훈련생 실습 3분

- `'신발'` → `2개 상품` (캔버스 스니커즈, 레더 로퍼). **버튼은 아직 `전체`가 검은색**이에요. 버튼 모양은 Step 8에서 맞춰요.
- `'신발'` + `'캔버스'` → `1개 상품` (캔버스 스니커즈)
- 이벤트를 하나도 안 만들었는데, **상태만 바꿔도 화면이 바뀌어요.** 이게 render 구조의 힘이에요.

확인했으면 두 줄을 **`'전체'`와 `''`로 꼭 되돌려 두세요.**

---

## 7. 검색창 연결 — input 이벤트 → 상태 → render

> ⏱ [첫날 4교시] 강사 설명 총 8분 · 훈련생 실습 총 14분 (합계 22분)

### ✍️ 따라 치기 — Step 7. 검색창 연결하기

⏱ 훈련생 실습 7분

`main.js` 맨 아래에 이어서 칩니다.

```js
searchInput.addEventListener('input', (event) => {
  searchText = event.target.value.trim();
  render();
});
```

### 🔍 결과 확인

⏱ 훈련생 실습 3분

검색창에 `캔버스` → `2개 상품`(캔버스 스니커즈, 캔버스 토트백). `셔츠` → `1개 상품`. `없는상품` → `0개 상품`과 `조건에 맞는 상품이 없어요.` 글자를 지우면 다시 8개.

### 한 줄씩 뜯어보기

⏱ 강사 설명 5분

| 코드 | 뜻 |
|---|---|
| `event.target.value` | 검색창에 지금 든 글자 (Day 06) |
| `.trim()` | 앞뒤 빈칸 자르기. `' 셔츠 '`로 쳐도 `'셔츠'`로 검색돼요 |
| `searchText = ...` | ① 상태 바꾸기 |
| `render();` | ② 다시 그리기 |

### 🔧 바꿔보기

⏱ 훈련생 실습 4분

- Step 7의 `.trim()`을 지우고 저장한 뒤, 검색창에 `셔츠 `(뒤에 빈칸 하나)를 쳐 보세요. → `0개 상품`. `'린넨 셔츠'` 안에는 `'셔츠 '`(빈칸 포함)가 없으니까요. `.trim()`을 다시 붙이면 `1개 상품`. 사용자는 빈칸을 실수로 자주 넣어요.

### 💡 왜 화면을 직접 고치지 않을까?

⏱ 강사 설명 3분

리스너 안에서 카드를 직접 숨기고 보여 주면, 검색과 카테고리가 **서로의 결과를 모른 채** 화면을 덮어써서 금방 꼬여요. 상태만 바꾸고 `render()`가 **세 상태를 한꺼번에 보고** 그리면, 검색 + 카테고리 + 좋아요가 몇 개 겹쳐도 항상 맞아요.

---

## 8. 카테고리 버튼 연결 — 버튼 모양도 render가

> ⏱ [첫날 4교시~둘째 날 1교시] 강사 설명 총 6분 · 훈련생 실습 총 23분 (합계 29분)

### ✍️ 따라 치기 — Step 8. 카테고리 버튼 연결하기

⏱ 훈련생 실습 13분

`main.js` 맨 아래에 이어서 칩니다.

```js
filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    selectedCategory = button.textContent;
    render();
  });
});
```

저장하고 `신발`을 눌러 보세요. 카드는 2장이 되는데 **검은 버튼은 여전히 `전체`** 예요. 버튼 모양도 상태에 맞춰야죠. Step 4 `render` 함수 안 **맨 끝**(`emptyMessage.hidden = ...` 줄 아래)에 추가합니다.

```js
  emptyMessage.hidden = visibleProducts.length > 0;

  filterButtons.forEach((button) => {                                          // ← 새로 추가
    button.classList.toggle('is-active', button.textContent === selectedCategory); // ←
  });                                                                          // ←
}
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

`신발` → 신발 버튼이 검게, 카드 2장. 검색창에 `캔버스`까지 치면 1장. `전체`를 누르면 캔버스 상품 2장.

### 한 줄씩 뜯어보기

⏱ 강사 설명 6분

| 코드 | 뜻 |
|---|---|
| `selectedCategory = button.textContent;` | 누른 버튼 글자(`'신발'`)가 곧 카테고리 이름 |
| `classList.toggle('is-active', 조건)` | 두 번째 값이 `true`면 **붙이기만**, `false`면 **떼기만** (MDN: force 매개변수) |
| `button.textContent === selectedCategory` | 이 버튼이 선택된 카테고리인가? → 딱 하나만 `true` |

> 💡 Day 06 탭 메뉴는 "전부 끄고 누른 것만 켜기"를 리스너 안에서 했죠. 오늘은 그 일을 `render()`가 **상태를 보고** 해요. 그래서 Step 6의 예상해 보기처럼 상태를 코드로 바꿔도 버튼이 알아서 맞아요.

### 💥 일부러 틀려 보기

⏱ 훈련생 실습 4분

Step 8 리스너 안의 `render();` 줄을 지우고, 그 자리에 `console.log(selectedCategory);`를 써 보세요. 버튼을 누르면 콘솔에는 `신발`이 찍히는데 **화면은 안 바뀌어요.** 상태는 바뀌었지만 다시 그리라고 안 했으니까요. "상태를 바꿨으면 `render()`" — 확인했으면 `render();`로 되돌려 두세요.

### 🔧 바꿔보기

⏱ 훈련생 실습 4분

- `index.html`의 `<button class="filter-btn" type="button">가방</button>` 아래에 `<button class="filter-btn" type="button">모자</button>`를 추가하면? → JS는 그대로인데 `모자` 버튼이 동작하고 `0개 상품` + `조건에 맞는 상품이 없어요.` (모자 상품이 없으니까요). 확인 후 지우세요.

---

## 9. 좋아요 — 상태를 "새로 만들어" 바꾸기

> ⏱ [둘째 날 1교시] 강사 설명 총 11분 · 훈련생 실습 총 23분 (합계 34분)

### 개념 이해

⏱ 강사 설명 3분

하트를 누르면 그 상품의 `liked`를 뒤집고(`false` ↔ `true`) 다시 그려요. 이때 원래 상품 객체를 직접 고치지 않고, **바뀐 복사본이 든 새 배열**을 만들어 `products`에 넣어요(Day 04의 `map` + 전개).

```
products = products.map((product) =>
  id가 같은 상품이면 → { ...product, liked: !product.liked }  (복사 + liked만 뒤집기)
  아니면            → product                                  (그대로)
);
```

### ✍️ 따라 치기 — Step 9. 좋아요 토글하기

⏱ 훈련생 실습 13분

먼저 `main.js` 맨 아래에 이어서 함수를 칩니다.

```js
function toggleLike(id) {
  products = products.map((product) =>
    product.id === id ? { ...product, liked: !product.liked } : product
  );
  render();
}
```

그리고 Step 3 카드 함수 안, `likeButton.textContent = ...` 줄 **바로 아래**에 클릭 연결을 추가합니다.

```js
  likeButton.textContent = product.liked ? '♥' : '♡';
  likeButton.addEventListener('click', () => { // ← 새로 추가
    toggleLike(product.id);                    // ←
  });                                          // ←

  card.append(image, info, likeButton);
```

### 🤔 예상해 보기

⏱ 훈련생 실습 3분

`오버핏 니트`를 ♥로 만든 다음 `하의` 버튼을 눌렀다가 다시 `상의`로 돌아오면, `오버핏 니트`의 하트는 ♡일까요 ♥일까요? 화면(카드)은 그사이 완전히 지워졌다가 새로 그려졌어요. 먼저 적어 보고 확인하세요.

### 🔍 결과 확인

⏱ 훈련생 실습 3분

`오버핏 니트`의 ♡를 누르면 ♥. 다시 누르면 ♡. ♥로 만든 다음 `하의`를 눌렀다가 `상의`로 돌아와도 **♥가 그대로** 남아 있어요. 화면은 매번 새로 그려지지만, 좋아요는 **상태(`products`)** 에 기억되어 있으니까요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 5분

| 코드 | 뜻 |
|---|---|
| `toggleLike(product.id)` | 카드를 만들 때의 그 상품 `id`를 기억해 뒀다가 넘겨요 |
| `product.id === id ? A : B` | 누른 상품이면 A, 아니면 B (삼항 연산자) |
| `{ ...product, liked: !product.liked }` | 상품을 복사하고 `liked`만 반대로 (Day 04) |
| `products = ...` → `render()` | 상태 바꾸기 → 다시 그리기. **오늘의 규칙 그대로** |

### 🔧 바꿔보기

⏱ 훈련생 실습 4분

- Step 9 `toggleLike`의 `liked: !product.liked`를 `liked: true`로 고치면? → 한 번 ♥가 되면 다시 눌러도 ♡로 안 돌아와요("좋아요 취소 불가"). 확인 후 `!product.liked`로 되돌려 두세요.

### 💡 왜 복사본을 만들까?

⏱ 강사 설명 3분

지금 앱에서는 `product.liked = !product.liked;`로 직접 고쳐도 동작은 해요. 하지만 React는 "**새 값이 들어왔다**"를 보고 화면을 다시 그려요. 원래 객체를 직접 고치면 React는 바뀐 걸 모를 수 있어요. 그래서 처음부터 **새로 만들어 바꾸는 습관**을 들여요.

---

## 정리 — 이 앱의 흐름

> ⏱ [둘째 날 1~2교시] 강사 설명 총 3분 · 훈련생 실습 총 11분 (합계 14분)

⏱ 바로 아래 본문 — 강사 설명 3분 · 훈련생 실습 7분

```
         ┌──────────────── 이벤트 ────────────────┐
         │ 검색창 input · 카테고리 click · 하트 click │
         │ (처음: fetch 로 데이터 도착)               │
         └───────────────────┬────────────────────┘
                             ▼
              상태 바꾸기 (let 변수 3개)
     products · searchText · selectedCategory
                             ▼
                        render()
   getVisibleProducts() → 카드 · 개수 · 없어요 · 버튼 모양
                             ▼
                           화면
```

화면은 `render()`만 바꿔요. 다른 곳에서는 **상태만** 바꿔요. 이 한 방향 흐름 덕분에 기능이 늘어나도 코드가 꼬이지 않아요.

### 🔧 바꿔보기

⏱ 훈련생 실습 4분

- `data/products.json`에서 아무 상품의 `"liked": false`를 `true`로 고쳐 저장 → 처음부터 ♥로 그려져요. (확인 후 되돌리기)

---

## 실습 과제

> ⏱ [둘째 날 2~4교시] 훈련생 실습 108분

### 기본 과제 — 앱을 내 손으로 완성하기

⏱ 훈련생 실습 68분

> 🔴 **AI 없이** 해요 · 막히면 🟡 "정답 말고 **힌트만** 줘"

강의 자료 `exercises/` 폴더를 VS Code로 열고 **`index.html`을 Live Server로** 엽니다. `exercise.js`의 **TODO**를 순서대로 채우세요. 카드 함수와 불러오기 함수는 미리 들어 있어요. (`style.css`, `utils.js`, `data/products.json`, `images` 폴더도 있어요.)
`// TODO` 줄은 지우지 말고 **그 아래 빈 줄에** 코드를 치세요. (TODO 3·4는 `true`라고 적힌 줄을 고쳐요.)

> 처음 열면 `상품을 불러오지 못했어요...`와 콘솔에 `ReferenceError: products is not defined`가 보여요. 상태 변수를 아직 안 만들어서 그래요. TODO 1을 채우면 카드 8장이 나와요. (개수 문구는 `불러오는 중...` 그대로예요. TODO 2를 채우면 `8개 상품`으로 바뀌어요.)

할 일 요약:
1. 상태 변수 3개 만들기 (`products`, `searchText`, `selectedCategory`)
2. `render()` 안에서 개수 문구와 "없어요" 문구(`hidden`) 처리
3. `getVisibleProducts()`의 카테고리 조건 (`matchCategory`)
4. `getVisibleProducts()`의 검색 조건 (`matchSearch`)
5. 검색창 `input` 이벤트 → `searchText` → `render()`
6. 카테고리 버튼 `click` 이벤트 → `selectedCategory` → `render()`
7. `toggleLike(id)` 완성 (`map` + `{ ...product, liked: !product.liked }`)

### 도전 과제 — 정렬, 좋아요만 보기, 좋아요 개수

⏱ 훈련생 실습 20분

> 🟢 **AI 써도 돼요** — 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 해요

`exercises/challenge.html`을 Live Server로 열고 `exercises/challenge.js`에 직접 설계해 보세요. (힌트만 있어요!)
- 먼저 **기본 과제를 끝낸 `exercise.js` 내용을 전부 `challenge.js`에 복사**해서 시작해요. (`challenge.html`에는 정렬 상자, `♥ 좋아요만` 버튼, `♥ 0` 표시가 이미 들어 있어요)
- 정렬: 기본순 / 낮은 가격순 / 높은 가격순 (상태 `sortOrder`, `change` 이벤트, `sort`)
- 좋아요만 보기 켜기/끄기 (상태 `showLikedOnly`)
- 헤더에 좋아요한 상품 수 `♥ 2`
- 새 기능도 규칙은 같아요: **상태 하나 추가 → 이벤트에서 상태 바꾸기 → `render()`에서 반영**

정답은 `solutions/` 폴더에 있어요. **먼저 스스로 끝까지 해 본 다음** 비교하세요.

### 🤖 AI 실무 — README 초안 받고 사실 확인

⏱ 훈련생 실습 20분

> 🟢 **AI 써요** — 이 회차의 🔴 과제(따라 치기·기본 과제)를 **AI 없이** 끝낸 뒤에 해요. 일하는 순서는 [AI 실무 7단계](../../docs/AI-실무-설계.md#ai-실무-7단계) 그대로예요. [로드맵](../../docs/AI-실무-설계.md#2-여섯-단계-로드맵)에서는 **3단계 · AI로 협업 문서 쓰기** 이에요.

| 도구 | AI 역할 | 오늘 익히는 실무 기술 |
|---|---|---|
| Claude · ChatGPT · Gemini 중 하나 (무료 플랜 가능) | 문서 보조 | 문서의 **사실 확인**하기 |

1. **맥락 주기**: 파일 목록과 기능 목록을 줘요.
2. **요청(사양)**: 아래를 붙여 넣고 `[ ]` 를 내 내용으로 채워요.

```text
이 상품 앱의 README를 써 줘. 형식: 소개 · 기능 · 파일 구조 · 실행 방법. 내가 준 정보 밖의 기능은 쓰지 마.
[파일·기능 목록]
```

3. **검증**: README의 문장마다 **실제로 되는지** 확인하고, 없는 기능이 적혀 있으면 지워요.
4. **기록**: AI 사용 기록 3칸(맡긴 것 / 내가 고친 것 / 한 줄씩 설명할 수 있나?)을 채워요.

---

## 자주 나는 오류

> ⏱ [둘째 날 4교시] 강사 설명 8분

| 증상 (콘솔 메시지) | 원인 | 해결 |
|---|---|---|
| `ReferenceError: products is not defined` (catch에서 찍힘) + 화면에 `불러오지 못했어요` | 상태 변수 `let products = [];`를 안 만듦 | Step 2 확인 |
| `0개 상품` + `조건에 맞는 상품이 없어요.` (오류 없음) | `loadProducts` 안에서 `let products = ...`로 새 상자를 만듦 | `let` 빼고 `products = ...` |
| 검색·버튼을 눌러도 화면이 안 바뀜 (콘솔엔 값이 바뀜) | 상태만 바꾸고 `render()`를 안 부름 | 리스너 끝에 `render();` |
| 누를 때마다 카드가 계속 늘어남 | `render()`에서 `productList.innerHTML = '';`로 비우지 않음 | 그리기 전에 비우기 |
| 카드는 걸러지는데 검은 버튼이 안 옮겨감 | `render()`에 버튼 `classList.toggle('is-active', ...)`가 없음 | Step 8 두 번째 코드 |
| `.../data/products.json` `404 (Not Found)` | `data` 폴더를 안 만들었거나 `products.json`이 다른 곳에 있음 | `js-day08/data/products.json` 위치 확인 |
| `GET .../images/shirt.jpg 404 (Not Found)` (카드는 나오는데 사진 자리에 상품 이름 글자만 보임) | `images` 폴더를 안 복사했거나 `data` 폴더 안 등 다른 곳에 둠, 또는 이름 철자가 다름 | `js-day08/images/shirt.jpg` 위치 확인 (`index.html` 바로 옆) |
| `TypeError: Cannot read properties of undefined (reading 'includes')` (처음 화면에선 `상품을 불러오지 못했어요...` + `catch`가 찍은 오류, 검색할 때는 `Uncaught TypeError`) | `product.name`을 `product.title` 등 없는 이름으로 씀 | `products.json`의 필드 이름(`id`, `name`, `category`, `price`, `image`, `liked`) 확인 |
| `Access to script at 'file:///...' ... CORS policy` | 더블클릭으로 엶 | Live Server |

## 오늘의 체크리스트

> ⏱ [둘째 날 4교시] 훈련생 실습 5분

- [ ] 이 앱의 상태 세 가지와 각각 언제 바뀌는지 말할 수 있다
- [ ] `render()`가 하는 일 세 가지(카드, 개수·없어요, 버튼 모양)를 말할 수 있다
- [ ] 이벤트 리스너에서는 "상태 바꾸기 → `render()`"만 한다
- [ ] 두 조건을 `&&`로 묶어 거를 수 있다
- [ ] `{ ...product, liked: !product.liked }`로 좋아요를 바꾸는 이유를 설명할 수 있다

---

## 이 앱을 React로 만들면? (Day 16 예고)

> ⏱ [둘째 날 4교시] 강사 설명 총 6분 · 훈련생 실습 총 13분 (합계 19분)

Day 11부터 배우는 **React**는 오늘 우리가 손으로 만든 구조를 **도구로 만들어 둔 것**이에요. Day 16에 이 앱을 React로 **똑같이** 다시 만들어요(같은 화면, 같은 클래스 이름, 같은 `products.json`). 지금 미리 짝을 맞춰 보세요.

| 오늘(JavaScript) | React에서는 | 배우는 날 |
|---|---|---|
| `let searchText = '';` (상태 변수) | `const [searchText, setSearchText] = useState('');` | Day 13 |
| 상태를 바꾸고 **직접** `render()` 부르기 | `setSearchText(...)`만 하면 React가 **알아서** 다시 그림 | Day 13 |
| `render()`가 `createElement`로 카드 만들기 | JSX로 HTML처럼 쓰기: `<li className="product-card">...</li>` | Day 11 |
| `createProductCard(product)` 함수 | `<ProductCard product={product} />` 컴포넌트 (Figma 컴포넌트와 같은 개념) | Day 12 |
| `visibleProducts.map(...)` + `append(...cards)` | `{visibleProducts.map((product) => <ProductCard key={product.id} ... />)}` | Day 14 |
| `addEventListener('input', ...)` | `<input onChange={...} />` | Day 13·15 |
| `productList.innerHTML = '';`로 비우고 다시 그리기 | 필요 없음. React가 **바뀐 부분만** 골라 고쳐 줌 | Day 14 |
| `loadProducts()`를 파일 끝에서 한 번 부르기 | `useEffect`로 "처음 한 번" 불러오기 | Day 16 |
| `{ ...product, liked: !product.liked }` | **그대로 똑같이** 씀 | — |

아래는 **읽기만 하세요**(지금 치지 마세요). Day 16에 만들 코드의 생김새예요. 오늘 만든 것과 무엇이 짝인지 찾아보세요.

```jsx
import { useState } from 'react';

function App() {
  const [products, setProducts] = useState([]);
  const [searchText, setSearchText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('전체');

  // 오늘의 getVisibleProducts 와 같은 조건
  const visibleProducts = products.filter((product) =>
    (selectedCategory === '전체' || product.category === selectedCategory) &&
    product.name.includes(searchText)
  );

  return (
    <ul className="product-list">
      {visibleProducts.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </ul>
  );
}
```

오늘 "상태 → render → 화면"을 손으로 해 봤기 때문에, React가 **무엇을 대신해 주는지** 바로 보일 거예요. 오늘 만든 `js-day08` 폴더는 지우지 말고 꼭 보관하세요. Day 10에 GitHub Pages로 배포하고, Day 16에 나란히 놓고 비교해요.

## 다음 시간 예고

> ⏱ [둘째 날 4교시] 강사 설명 3분

상품 앱 완성! 수고했어요. 그런데 오늘 코드를 치다 보면 빨간 오류도 보고, "오류는 없는데 화면이 이상한" 순간도 있었죠?
다음 시간(JS 디버깅 연습)에는 Chrome **DevTools** 로 오류 메시지를 읽고, 변수 값을 직접 들여다보고, 파일이 제대로 불러와졌는지(Network) 확인하는 **고장 찾는 순서**를 익혀요.
