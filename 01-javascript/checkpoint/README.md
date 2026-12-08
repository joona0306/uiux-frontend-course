# JS 점검 (보충·평가)

> 📅 과정 89~90일차 · [218일 목차](../../README.md)

> 🤖 **AI 사용**: 🔴 오늘은 **전부 AI 없이** 해요. 내 실력이 어디까지인지 보는 날이에요.

> ⏱ **수업 시간**(예정): 이 회차는 **이틀**이에요(하루 4교시, 교시마다 수업 50분 + 쉬는 시간 10분). 강사 설명 총 58분 · 훈련생 실습 총 342분 = 수업 400분. 어느 날 몇 교시에 하는지는 절 제목 아래 `[첫날 N교시]` 를 보세요. 늦어져도 괜찮아요 — 기본 과제까지가 목표예요

> JavaScript 단원의 마지막 날이에요. 오늘은 새로 배우지 않고, **지금 내 실력이 어디까지인지** 확인해요.
> Figma로 치면 디자인 시스템을 다 만든 뒤 **컴포넌트 하나하나를 점검표로 확인**하는 날이에요. 점수는 "부족한 곳을 찾는 지도"일 뿐이에요. 둘째 날에는 그 지도대로 **보충**합니다.

> ✍️ **오늘의 약속**: 몸풀기 코드도 복사하지 말고 **직접 쳐 보세요.** 점검 문제는 **실행하기 전에 먼저 답을 쓰는 것**이 핵심이에요.

> ⚠️ 실습 2·3은 **Live Server로** 엽니다. (`<dialog>`, `fetch`, `import`)

## 오늘의 목표

> ⏱ [첫날 1교시] 강사 설명 3분

- [ ] 변수부터 fetch까지, 코드를 읽고 결과를 **실행 전에** 적을 수 있는지 확인한다.
- [ ] 데이터 가공·인터랙션·불러오기 앱을 **혼자** 완성할 수 있는지 확인한다.
- [ ] 점검 결과로 내 약한 곳을 찾고, 다시 볼 회차와 Step을 스스로 정한다.

## 오늘 쓰는 말 (용어 사전)

> ⏱ [첫날 1교시] 강사 설명 5분

| 용어 | 쉬운 뜻 |
|---|---|
| 점검 (Checkpoint) | 한 단원을 마치고 **어디까지 할 수 있는지** 확인하는 시간 |
| 읽기 문제 | 코드를 **실행하지 않고** 결과를 적는 문제. 머릿속으로 프로토타입을 재생하는 힘을 봐요 |
| 실습 문제 | `exercises/` 의 TODO를 채워 **동작하는 결과물**을 만드는 문제 |
| 보충 | 점검에서 약했던 곳을 **해당 회차·Step으로 돌아가** 다시 해 보는 것 |
| 답안지 | `exercises/answer-sheet.md`. 읽기 문제 답과 실습 진행 표시를 적는 파일 |
| `change` 이벤트 | `<select>`에서 다른 것을 **고를 때** 한 번 일어나는 이벤트 (Day 06 용어 사전, Day 06 Step 4 표) |

---

## 준비하기

> ⏱ [첫날 1교시] 강사 설명 총 3분 · 훈련생 실습 총 5분 (합계 8분)

1. 바탕화면(또는 수업 폴더)에 `js-checkpoint` 폴더를 만들고 VS Code로 엽니다 (**File → Open Folder…**).
2. 강의 자료 `01-javascript/checkpoint/examples/`에서 **`data.js`만 복사**해 `js-checkpoint`에 붙여 넣습니다. (상품 8개 배열 `products`)
3. `index.html`, `main.js`를 새로 만듭니다. (몸풀기용)
4. 점검 문제는 강의 자료 `checkpoint/exercises/` 폴더에 있어요. 몸풀기를 마친 뒤 강사 안내에 따라 엽니다.

```
js-checkpoint/            ← 몸풀기 (직접 침)
├─ index.html
├─ main.js
└─ data.js   ← 복사

checkpoint/exercises/      ← 점검 문제 (강의 자료 그대로)
├─ answer-sheet.md         답안지
├─ task1-data/             실습 1 (콘솔)
├─ task2-interaction/      실습 2 (Live Server)
└─ task3-app/              실습 3 (Live Server)
```

---

> 🔴 점검 회차예요. 여기부터 끝까지 **전부 AI 없이** 해요

## 1. 오늘 점검은 이렇게 해요

> ⏱ [첫날 1교시] 강사 설명 14분

### 개념 이해

⏱ 강사 설명 14분

| 순서 | 무엇을 | 시간(예정) | 자료 보기 |
|---|---|---|---|
| ① | 몸풀기 (2절) | 20분 (첫날) | 자유 |
| ② | 실습 문제 3개 (실습 과제) | 150분 (첫날) | 강의 자료·MDN은 봐도 돼요. **AI 도구는 쓰지 않아요** |
| ③ | 읽기 문제 14개 (3절) — 답안지에 쓰기 | 40분 (둘째 날 1교시) | **안 봐요** (머릿속으로만) |
| ④ | 강사 채점·한 사람씩 짧은 피드백 | 둘째 날 | — |
| ⑤ | 보충 (4절 표를 보고 내 약한 곳부터) | 둘째 날 | 자유 |

- 이틀 동안 해요. 순서가 README 절 순서와 달라요: **첫날** 2절 몸풀기 → 실습 과제, **둘째 날** 3절 읽기 문제 → 4절 보충.
- 점수: 읽기 문제 30점 + 실습 70점 = **100점**. 문제마다 점수가 적혀 있어요.
- 실습은 **부분 점수**가 있어요. 다 못 끝내도, 되는 데까지 하고 콘솔 오류가 없게 저장해 두세요.
- AI 도구를 쓰지 않는 이유: 오늘은 **내** 실력이 어디까지인지 보는 날이라서예요. AI 도구 활용은 R03에서 따로 배워요.

---

## 2. 몸풀기 — 데이터 → 화면 → 이벤트 한 바퀴

> ⏱ [첫날 1교시] 강사 설명 총 2분 · 훈련생 실습 총 18분 (합계 20분)

### 개념 이해

⏱ 강사 설명 1분

몸풀기는 JS 단원의 핵심 흐름을 10분 만에 한 바퀴 도는 거예요. **배열을 거르고(Day 04) → 화면 목록으로 그리고(Day 05) → 고를 때마다 다시 그리기(Day 06·08).**

### ✍️ 따라 치기 — Step 1. 몸풀기 페이지 만들기

⏱ 훈련생 실습 5분

`index.html`에 칩니다. 먼저 머리와 제목:

```html
<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <title>JS 점검 — 몸풀기</title>
</head>
<body>
  <h1>몸풀기 — 카테고리별 상품</h1>
```

이어서 고르는 상자와 목록 자리, 스크립트:

```html
  <label for="category-select">카테고리</label>
  <select id="category-select">
    <option value="전체">전체</option>
    <option value="상의">상의</option>
    <option value="하의">하의</option>
    <option value="신발">신발</option>
    <option value="가방">가방</option>
  </select>
  <p class="count"></p>
  <ul class="name-list"></ul>
```

마지막으로:

```html
  <script src="data.js"></script>
  <script src="main.js"></script>
</body>
</html>
```

### 🔍 결과 확인

⏱ 훈련생 실습 1분

Live Server로 열면 제목, `카테고리 [전체 ▾]` 상자만 보여요. 목록은 아직 비어 있어요.

### ✍️ 따라 치기 — Step 2. 배열을 목록으로 그리기

⏱ 훈련생 실습 4분

`main.js`에 칩니다.

```js
const countText = document.querySelector('.count');
const nameList = document.querySelector('.name-list');
```

바로 아래에 이어서:

```js
function showProducts(category) {
  const visible = products.filter((product) => category === '전체' || product.category === category);
  nameList.innerHTML = '';
  visible.forEach((product) => {
    const item = document.createElement('li');
    item.textContent = `${product.name} (${product.price.toLocaleString('ko-KR')}원)`;
    nameList.append(item);
  });
  countText.textContent = `${visible.length}개`;
}
```

바로 아래에 한 줄:

```js
showProducts('전체');
```

### 🤔 예상해 보기

⏱ 훈련생 실습 1분

저장하면 `.count`에 무엇이, 목록 첫 줄과 마지막 줄에 무엇이 보일까요?

### 🔍 결과 확인

⏱ 훈련생 실습 1분

`8개`, 첫 줄 `린넨 셔츠 (39,000원)`, 마지막 줄 `캔버스 토트백 (29,000원)`.

### 한 줄씩 뜯어보기

⏱ 강사 설명 1분

| 코드 | 뜻 | 배운 날 |
|---|---|---|
| `category === '전체' \|\| product.category === category` | '전체'면 모두 통과, 아니면 같은 카테고리만 | Day 02·08 |
| `nameList.innerHTML = ''` | 다시 그리기 전에 비우기 (안 비우면 계속 쌓여요) | Day 08 |
| `forEach` + `createElement` + `append` | 하나씩 만들어 넣기 (Day 05의 `map` + `append(...배열)`과 결과가 같아요) | Day 04·05 |

### ✍️ 따라 치기 — Step 3. 고를 때마다 다시 그리기

⏱ 훈련생 실습 2분

`main.js` 맨 아래에 이어서 칩니다.

```js
const categorySelect = document.querySelector('#category-select');

categorySelect.addEventListener('change', (event) => {
  showProducts(event.target.value);
});
```

### 🤔 예상해 보기

⏱ 훈련생 실습 1분

`신발`을 고르면 몇 개, 무엇이 보일까요?

### 🔍 결과 확인

⏱ 훈련생 실습 1분

`2개`, `캔버스 스니커즈 (59,000원)`, `레더 로퍼 (89,000원)`. `전체`로 돌아가면 다시 `8개`.

### 💥 일부러 틀려 보기

⏱ 훈련생 실습 1분

Step 2 함수 안의 `nameList.innerHTML = '';` 줄을 지우고 저장한 뒤, 카테고리를 여러 번 바꿔 보세요. 오류는 없는데 목록이 **계속 쌓여요**(개수 문구는 맞는데 줄은 늘어나요). 다시 그리기 전에는 **비우기**. 되돌려 두세요.

### 🔧 바꿔보기

⏱ 훈련생 실습 1분

- Step 2의 `` `${visible.length}개` ``를 `` `${visible.length}개 상품이 있어요` ``로 고치면? → `8개 상품이 있어요`.
- `index.html`의 `<option value="가방">가방</option>` 아래에 `<option value="모자">모자</option>`를 넣으면? → `모자`를 고르면 `0개`, 목록은 비어요. 확인했으면 지워 두세요.

---

## 3. 읽기 문제 (30점)

> ⏱ [둘째 날 1교시] 훈련생 실습 40분

**실행하지 말고** 결과를 `exercises/answer-sheet.md`에 적으세요. `products`는 늘 쓰던 상품 8개 데이터예요(`data.js`와 같아요). 여러 줄이 찍히면 **순서대로** 모두, 오류가 나면 **오류 종류와 이유**를 적어요. (이 절의 코드는 **읽기만** 하세요.)

**1. (2점)**
```js
console.log('5' + 3 + 2);
console.log(5 + 3 + '2');
```

**2. (2점)**
```js
const total = 45000;
const hasCoupon = true;
if (total >= 50000 && hasCoupon) {
  console.log('A');
} else if (total >= 40000 || hasCoupon) {
  console.log('B');
} else {
  console.log('C');
}
```

**3. (2점)**
```js
let result = '';
for (let i = 1; i <= 5; i++) {
  if (i % 2 === 1) {
    result += i;
  }
}
console.log(result);
```

**4. (2점)**
```js
const getFee = (total) => { total >= 50000 ? 0 : 3000; };
console.log(getFee(10000));
```

**5. (2점)**
```js
const ids = products
  .filter((product) => product.price >= 50000)
  .map((product) => product.id);
console.log(ids);
```

**6. (3점)** 두 줄의 결과를 적으세요.
```js
const found = products.find((product) => product.category === '모자');
console.log(found);
console.log(found.name);
```

**7. (2점)**
```js
const a = { name: '린넨 셔츠', liked: false };
const b = a;
const c = { ...a };
b.liked = true;
console.log(a.liked, c.liked);
```

**8. (2점)** HTML에는 `<button class="buy-btn">구매</button>` 하나만 있어요. 두 줄의 결과를 적으세요.
```js
const buyButton = document.querySelector('.buy-button');
console.log(buyButton);
buyButton.addEventListener('click', () => {});
```

**9. (2점)** 페이지를 열고, 버튼을 **한 번** 누른 뒤까지 찍힌 결과를 순서대로 적으세요. (`quizButton`은 버튼 요소예요.)
```js
console.log('1');
quizButton.addEventListener('click', () => {
  console.log('2');
});
console.log('3');
```

**10. (2점)** 찍히는 순서를 적으세요. (`products.json`은 있는 파일이에요.)
```js
async function load() {
  console.log('A');
  const response = await fetch('./data/products.json');
  console.log('B', response.ok);
}
console.log('C');
load();
console.log('D');
```

**11. (3점)** `none.json`은 **없는** 파일이에요. ① 찍히는 결과를 적고 ② `response.ok` 확인을 넣는다면 어디에, 왜 넣을지 한 문장으로 쓰세요.
```js
async function loadMissing() {
  try {
    const response = await fetch('./data/none.json');
    console.log('상태:', response.status);
    const data = await response.json();
    console.log('개수:', data.length);
  } catch (error) {
    console.log('실패');
  }
}
loadMissing();
```

**12. (2점)** HTML은 `<button class="faq-btn" aria-expanded="false">질문</button>`이에요.
```js
const faqButton = document.querySelector('.faq-btn');
console.log(faqButton.getAttribute('aria-expanded') === false);
console.log(faqButton.getAttribute('aria-expanded') === 'false');
```

**13. (2점)** 두 줄의 결과를 적으세요. (`products[0]` 은 `린넨 셔츠`, `products[1]` 은 `오버핏 니트` 예요. 상품 객체에는 `stock` 이라는 속성이 **없어요**.)
```js
const { name, price, stock = 10 } = products[0];
console.log(name, price, stock);

const showName = ({ name }) => name;
console.log(showName(products[1]));
```

**14. (2점)** `utils.js` 에는 `export const formatPrice = ...`, `card.js` 에는 `export default function createProductCard(product) { ... }` 가 있어요. 아래 `main.js` 의 두 `import` 줄에는 각각 틀린 곳이 있어요. 줄마다 어떻게 고쳐야 하는지 **고친 줄**을 쓰세요.
```js
import { createProductCard } from './card.js';
import formatPrice from './utils.js';
```

---

## 4. 점검 뒤 보충 안내

> ⏱ [둘째 날 1~4교시] 강사 설명 총 20분 · 훈련생 실습 총 124분 (합계 144분)

강사에게 결과를 받으면, **틀린 문제·못 끝낸 실습**을 아래 표에서 찾아 그 회차로 돌아가세요. 점수가 높은 사람도 틀린 문제의 회차는 꼭 다시 봐요.

| 약한 곳 | 해당 문제 | 다시 볼 회차와 Step | 보충 연습 |
|---|---|---|---|
| 자료형·연산자 (`+` 이어 붙이기) | 1, 3 | Day 01 4절, JS 복습 ① Step 1 | JS 복습 ① 2절 문제 다시 풀기 |
| 조건·논리 연산자 | 2 | Day 02 1~5절, JS 복습 ① Step 2 | Day 02 기본 과제 |
| 함수와 `return` | 4 | Day 03 Step 3·4·8, JS 복습 ① Step 4 | Day 03 기본 과제 |
| 배열 메서드 (`map`/`filter`/`find`) | 5, 6, 실습 1 | Day 04 7절, JS 복습 ① 4·5절 | JS 복습 ① 기본·도전 과제 |
| 복사본과 원본 (`...`) | 7, 실습 1 TODO 5 | Day 04 6·8절, JS 복습 ① Step 7 | Day 04 도전 과제 |
| 구조 분해 (기본값·매개변수) | 13 | Day 04 5절 Step 7·9(구조 분해·매개변수). 기본값(`stock = 10`)은 강의에 설명이 없어요 — [MDN 구조 분해 기본값](https://developer.mozilla.org/ko/docs/Web/JavaScript/Reference/Operators/Destructuring_assignment#기본값) | Day 04 5절 따라 치기·바꿔보기 다시 |
| DOM 찾기·`null` 오류 | 8 | Day 05 2·9절, JS 디버깅 연습 Step 6 | JS 디버깅 연습 기본 과제 ⑤ |
| 이벤트 실행 시점 | 9 | Day 06 1절, JS 종합 복습 Step 2 | Day 06 기본 과제 |
| 모듈 (`export default`·이름 있는 `export`) | 14 | Day 07 1절 Step 2~4 | Day 07 기본 과제 |
| `async`/`await` 순서 | 10 | Day 07 4·5절, JS 종합 복습 Step 5 | JS 종합 복습 2절 다시 풀기 |
| `fetch` 실패 처리 | 11, 실습 3 TODO 1 | Day 07 7절, JS 종합 복습 Step 6 | Day 07 도전 과제 |
| `aria-*`·인터랙션 | 12, 실습 2 TODO 1 | JS 인터랙션 ① 1·3절 | JS 인터랙션 ① 기본 과제 |
| `<dialog>` 모달 | 실습 2 TODO 2·3 | JS 인터랙션 ② 3절 | JS 인터랙션 ② 기본 과제 5·6 |
| 상태 → render 구조 | 실습 3 TODO 2~4 | Day 08 2~8절 | Day 08 기본 과제를 처음부터 다시 |
| 폼 검사 | 실습 3 TODO 5 | JS 폼 검사 3절 | JS 폼 검사 기본 과제 |
| 막혔을 때 스스로 찾기 | (실습 전체) | JS 디버깅 연습 1~4절 | JS 디버깅 연습 도전 과제 |

---

## 실습 과제

> ⏱ [첫날 1~4교시] 훈련생 실습 150분

### 기본 과제 — 점검 실습 3개 (70점)

⏱ 훈련생 실습 150분

> 🔴 **AI 없이** 해요 (점검 회차)

강의 자료 `checkpoint/exercises/` 폴더를 VS Code로 열고, 실습 폴더마다 TODO를 채우세요. 각 TODO에 점수와 "확인" 방법이 적혀 있어요. 끝낸 것은 `answer-sheet.md`에 표시해요.
`// TODO` 줄은 지우지 말고 **그 아래 빈 줄에** 코드를 치세요.

| 실습 | 폴더 · 파일 | 여는 법 | 점수 | 할 일 요약 |
|---|---|---|---|---|
| 1. 데이터 다루기 | `task1-data/task1.js` | `index.html` (Live Server 권장) + 콘솔 | 20 | ① `formatPrice` ② 카테고리별 이름 배열 ③ 가격 합계 ④ 가장 싼 상품 ⑤ `liked` 뒤집은 새 배열 |
| 2. 인터랙션 | `task2-interaction/task2.js` | `index.html`을 Live Server | 25 | ① `aria-expanded` 아코디언 ② `<dialog>` 모달 열고 닫기 ③ 바깥 막 클릭으로 닫기 |
| 3. 상품 찾기 앱 | `task3-app/task3.js` | `index.html`을 Live Server | 25 | ① 불러오기(`try...catch`, `response.ok`) ② 거르기 ③ `render` ④ 카테고리 `change` ⑤ 검색 폼 검사 |

> 💡 막히면 **오늘 배운 순서대로**: 콘솔 빨간 줄 읽기 → `console.log`로 값 보기 → 중단점. 그래도 안 되면 그 TODO는 두고 **다음 TODO로** 넘어가세요. 부분 점수가 있어요.

> 💡 실습 3의 검색칸은 `required minlength="2"` 라서, 한 번 검색하고 나면 칸을 비운 채로는 검색할 수 없어요(`검색어를 입력해 주세요.`가 떠요). 걸러진 목록에서 **처음 상태(전체 8개)로 돌아가려면 새로고침(F5)** 하세요. 검색어를 지우고 되돌리는 `모두 보기` 버튼은 아래 도전 과제예요.

### 도전 과제 — 시간이 남으면 (점수 없음)

⏱ 따로 시간 없음 — 기본 과제를 끝내고 남는 시간에 해요

> 🔴 **AI 없이** 해요 (점검 회차)

실습 3을 끝냈다면 `task3-app/task3.js`에 더해 보세요. (힌트만 있어요!)
- `모두 보기` 버튼을 HTML에 추가하고, 누르면 검색어·카테고리·오류 문구를 모두 처음으로 (`form.reset()`과 상태 되돌리기, 그리고 `render()`)
- 결과 목록을 **가격 낮은 순**으로 (힌트: `sort`는 원래 배열을 바꿔요. `[...배열].sort((a, b) => a.price - b.price)`)

정답(실습 1~3)은 `solutions/` 폴더에 있어요. 점검이 **끝난 뒤** 강사가 안내하면 비교하세요.

---

## 자주 나는 오류

> ⏱ [둘째 날 4교시] 강사 설명 8분

| 증상 (콘솔 메시지) | 원인 | 해결 |
|---|---|---|
| `Uncaught SyntaxError: Identifier 'products' has already been declared` (실습 1, **다른 출력도 전부 사라짐**) | `data.js`에 있는 `products`를 또 만듦 | 이미 있는 `products`를 그대로 쓰기 |
| `Uncaught ReferenceError: getNamesByCategory is not defined` | 함수를 안 만들었거나 이름 철자가 다름 | TODO에 적힌 이름 그대로 |
| 아코디언이 열리기만 하고 안 닫힘 (오류 없음) | `getAttribute(...) === true` — 글자와 불리언 비교 | `=== 'true'` |
| `Uncaught TypeError: noticeDialog.showModal is not a function` | `<dialog>`가 아닌 요소를 찾음 | 선택자가 `.notice-dialog`인지 |
| 모달 안을 눌러도 닫힘 | 바깥 클릭에서 `event.target === dialog` 확인을 안 함 | `if (event.target === noticeDialog)` |
| `상품을 불러오지 못했어요.` + 콘솔 `TypeError: products.filter is not a function` | `await response.json()`의 `await` 빠짐 | `await` 붙이기 |
| `상품을 불러오지 못했어요.` + 콘솔 `ReferenceError: ... is not defined` | `try` 안(또는 `render`) 다른 줄의 오타가 `catch`로 감 | 오류 이름·`at` 줄 번호 읽기 |
| `Access to script at 'file:///...' ... CORS policy` | 더블클릭으로 엶 | Live Server |
| 찾기를 누르면 화면이 깜빡이고 입력이 사라짐 | `event.preventDefault()` 빠짐 | 리스너 맨 위에 |
| 검색해도 목록이 그대로 | `searchText`만 바꾸고 `render()`를 안 부름 | 상태를 바꿨으면 `render()` |

## 오늘의 체크리스트

> ⏱ [둘째 날 4교시] 훈련생 실습 5분

- [ ] 읽기 문제를 실행 없이 끝까지 풀었다
- [ ] 실습 1~3을 되는 데까지 하고, 콘솔 오류가 없게 저장했다
- [ ] 막혔을 때 콘솔·`console.log`·중단점 중 하나 이상을 써 봤다
- [ ] 결과를 받고, 4절 표에서 내가 다시 볼 회차와 Step을 골랐다
- [ ] 둘째 날 보충에서 그 회차의 과제를 하나 이상 다시 해 봤다

## 다음 시간 예고

> ⏱ [둘째 날 4교시] 강사 설명 3분

JavaScript 단원 끝! 수고했어요. 다음 시간(Day 09)에는 지금까지 만든 `js-day01` ~ `js-checkpoint`, `my-shop-js` 폴더를 **Git**으로 관리하는 법을 배워요. "최종_진짜최종_v3.fig" 대신, 저장할 때마다 **이름 붙은 기록(커밋)** 을 남기고 언제든 예전으로 돌아갈 수 있게 됩니다.
