# JS 복습 ① 배열·객체 집중

> 📅 과정 67~68일차 · [218일 목차](../../README.md)

> 🤖 **AI 사용**: 🔴 따라 치기·실습 과제는 **AI 없이** · 🟡 막히면 "정답 코드 말고 **힌트만** 줘"로 묻기 · 🟢 도전 과제는 AI를 써도 돼요. 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 내 것이에요 ([왜?](../../00-web/w01-start/README.md#ai를-쓰는-규칙))

> ⏱ **수업 시간**(예정): 이 회차는 **이틀**이에요(하루 4교시, 교시마다 수업 50분 + 쉬는 시간 10분). 강사 설명 총 86분 · 훈련생 실습 총 314분 = 수업 400분. 어느 날 몇 교시에 하는지는 절 제목 아래 `[첫날 N교시]` 를 보세요. 늦어져도 괜찮아요 — 기본 과제까지가 목표예요

> Day 01~04에서 배운 변수·조건·반복·함수·배열·객체를 **한 번에 정리**하는 날이에요.
> Figma로 치면 지금까지 만든 컴포넌트를 **한 페이지에 모아 놓고 점검**하는 시간이에요. 새 문법은 거의 없고, "코드를 읽고 결과를 맞히는 힘"을 기릅니다.

> ✍️ **오늘의 약속**: 코드는 복사하지 말고 **직접 쳐 보세요.** 오타가 나고 그걸 고치는 과정이 공부입니다.
> 막히면 `examples/` 폴더의 완성본과 **한 줄씩** 비교해 보세요.

> 📝 **오늘의 방법**: 문제 코드를 보면 **먼저 종이(또는 메모장)에 결과를 적고**, 그다음 직접 쳐서 저장하고 콘솔로 확인해요. 틀린 문제에 표시해 두면, 그게 바로 내가 다시 볼 곳이에요.

## 오늘의 목표

> ⏱ [첫날 1교시] 강사 설명 3분

- [ ] 변수·조건·반복·함수 코드를 읽고, 콘솔에 나올 결과를 실행 전에 적을 수 있다.
- [ ] 상품 배열에서 `map`·`filter`·`find`로 원하는 값을 골라 가공할 수 있다.
- [ ] 장바구니 데이터를 상품 데이터와 합쳐 합계·배송비가 있는 영수증을 출력할 수 있다.

## 오늘 쓰는 말 (용어 사전)

> ⏱ [첫날 1교시] 강사 설명 5분

지금까지 배운 말을 다시 모았어요. 뜻이 흐릿한 말에 표시해 두세요.

| 용어 | 쉬운 뜻 | 처음 배운 날 |
|---|---|---|
| 변수 (`const` / `let`) | 값에 이름표 붙인 상자. `const`는 바꿀 수 없는 상자, `let`은 바꿀 수 있는 상자 | Day 01 |
| 자료형 | 값의 종류. 문자열(`'글자'`), 숫자, 불리언(`true`/`false`), `undefined` | Day 01 |
| 조건문 (`if` / `else`) | "만약 ~라면" 갈림길 | Day 02 |
| 논리 연산자 (`&&` `\|\|` `!`) | 그리고 / 또는 / 아니다 | Day 02 |
| 삼항 연산자 | `조건 ? 값1 : 값2` — 둘 중 하나 고르기 | Day 02 |
| 반복문 (`for`, `while`, `for...of`) | 같은 일을 여러 번 | Day 02, 04 |
| 함수 · 매개변수 · `return` | 이름 붙인 코드 묶음 · 받을 값의 자리 · 돌려주는 결과 | Day 03 |
| 스코프 | 이름이 통하는 범위. `{ }` 안에서 만든 이름은 그 안에서만 | Day 03 |
| 배열 · 인덱스 · `length` | 줄 세운 목록 · 0부터 세는 자리 번호 · 개수 | Day 04 |
| 객체 · 속성 | 이름표 붙은 값 묶음 · `name: '린넨 셔츠'` 한 쌍 | Day 04 |
| 구조 분해 | `const { name, price } = product;` — 같은 이름으로 한 번에 꺼내기 | Day 04 |
| 전개 연산자 `...` | 내용물을 펼쳐 **새** 배열·객체에 쏟아 넣기 | Day 04 |
| `map` / `filter` / `find` / `forEach` | 바꾼 새 배열 / 거른 새 배열 / 하나 찾기 / 하나씩 실행만 | Day 04 |
| 메서드 이어 쓰기 (체이닝) | `products.filter(...).map(...)` 처럼 **돌려받은 값에 바로 점을 찍어** 다음 메서드를 부르는 것 (오늘 새로 붙인 이름) | 오늘 |

---

## 준비하기

> ⏱ [첫날 1교시] 강사 설명 총 6분 · 훈련생 실습 총 11분 (합계 17분)

1. 바탕화면(또는 수업 폴더)에 `js-day04a` 폴더를 새로 만들고, VS Code 메뉴 **File → Open Folder…** 로 엽니다.
2. 강의 자료 `01-javascript/day04a-review/examples/` 에서 **`data.js` 한 파일만 복사**해 `js-day04a` 폴더에 붙여 넣습니다.
   - `data.js`: Day 04 Step 5에서 친 상품 8개 배열 `products`가 그대로 들어 있어요. 오늘은 데이터를 다시 치지 않아요.
3. 탐색기에서 **새 파일** 아이콘으로 `index.html`, `main.js` 두 파일을 만듭니다.

```
js-day04a/
├─ index.html   ← 직접 침
├─ main.js      ← 직접 침
└─ data.js      ← 복사
```

4. `index.html`에 아래를 칩니다. Day 04와 거의 같고, `data.js` 줄이 **`main.js` 줄보다 위에** 하나 더 있어요.

```html
<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <title>JS 복습 ①</title>
</head>
<body>
  <h1>콘솔을 열어 보세요</h1>

  <script src="data.js"></script>
  <script src="main.js"></script>
</body>
</html>
```

5. `index.html`을 마우스 오른쪽 버튼 → **Open with Live Server** 로 열고, **F12 → Console** 탭을 열어 둡니다.

> 💡 `<script>` 두 개는 위에서 아래로 실행되고, **이름 공간을 함께 써요**(Day 03·04 도전 과제에서 본 것처럼). 그래서 `main.js`에서 `products`를 바로 쓸 수 있어요. 대신 `main.js`에서 `const products = ...`를 또 만들면 `Identifier 'products' has already been declared` 오류가 나요.

> 오늘도 모든 Step은 따로 말이 없으면 **`main.js` 맨 아래에 이어서** 칩니다. 앞에서 친 코드는 지우지 마세요.

---

> 🔴 여기부터 실습 과제까지 **따라 치기는 AI 없이** · 막히면 🟡 "정답 말고 **힌트만** 줘"

## 1. 한눈에 보는 Day 01~04 (개념 요약 표)

> ⏱ [첫날 1교시] 강사 설명 15분

문제를 풀기 전에 표를 한 번 훑어보세요. 문제를 풀다 막히면 다시 이 표로 돌아오면 돼요. (이 절은 **읽기만** 하세요.)

| 하고 싶은 일 | 코드 모양 | 결과 예 | 배운 날 |
|---|---|---|---|
| 값 담기 | `const price = 39000;` / `let count = 0;` | — | Day 01 |
| 글자 이어 붙이기 | `'3' + 4` | `'34'` (문자열이 끼면 이어 붙이기) | Day 01 |
| 나머지 | `10 % 3` | `1` | Day 01 |
| 같은지 비교 | `price === 39000` | `true` (항상 `===`) | Day 01 |
| 갈림길 | `if (조건) { } else { }` | — | Day 02 |
| 둘 중 하나 고르기 | `isSoldOut ? '품절' : '구매 가능'` | `'구매 가능'` | Day 02 |
| N번 반복 | `for (let i = 1; i <= 5; i++) { }` | 1~5 | Day 02 |
| 더해 가기 | `let sum = 0;` → 반복 안에서 `sum += 값;` | — | Day 02 |
| 함수 만들기 | `const double = (n) => n * 2;` | `double(5)` → `10` | Day 03 |
| 문장 만들기 | `` `${name}님` `` | `'민지님'` | Day 03 |
| 배열에서 꺼내기 | `products[0]`, `products.length` | 첫 상품, `8` | Day 04 |
| 객체에서 꺼내기 | `product.name`, `const { name } = product;` | `'린넨 셔츠'` | Day 04 |
| 하나씩 돌기 | `for (const product of products) { }` | — | Day 04 |
| 바꾼 새 배열 | `products.map((product) => product.name)` | 이름 8개 배열 | Day 04 |
| 거른 새 배열 | `products.filter((product) => product.price < 40000)` | 상품 3개 배열 | Day 04 |
| 하나 찾기 | `products.find((product) => product.id === 3)` | 상품 객체 1개 (없으면 `undefined`) | Day 04 |
| 바뀐 복사본 | `{ ...product, liked: true }` | 새 객체 (원본 그대로) | Day 04 |

---

## 2. 손으로 풀기 ① — 변수·연산자·조건

> ⏱ [첫날 1~2교시] 강사 설명 총 14분 · 훈련생 실습 총 33분 (합계 47분)

### 개념 이해

⏱ 강사 설명 3분

"코드를 읽고 결과를 맞히는 힘"은 디자이너가 **프로토타입을 재생하기 전에 흐름을 머릿속으로 따라가 보는 것**과 같아요. 실행하기 전에 예상하는 습관이 있으면, 결과가 이상할 때 **어디서 틀렸는지** 바로 보여요.

### ✍️ 따라 치기 — Step 1. 문자열과 숫자 섞기

⏱ 훈련생 실습 8분

`main.js`에 칩니다.

```js
console.log('3' + 4 + 5);
console.log(3 + 4 + '5');
console.log(typeof '39000');
console.log(10 % 4);
```

### 🤔 예상해 보기

⏱ 훈련생 실습 3분

저장하기 **전에** 네 줄의 결과를 종이에 적어 보세요. 힌트: `+`는 **왼쪽부터** 차례로 계산해요.

<details>
<summary>정답 보기</summary>

```
345
75
string
2
```
- 첫 줄: `'3' + 4` → `'34'`(문자열이 끼었으니 이어 붙이기) → `'34' + 5` → `'345'`
- 둘째 줄: `3 + 4` → `7`(둘 다 숫자라 더하기) → `7 + '5'` → `'75'`
- 같은 숫자 세 개인데 **순서**만 바꿔도 결과가 달라요. 입력칸에서 받은 숫자(문자열)를 계산할 때 이 함정을 자주 만나요.
</details>

### 🔍 결과 확인

⏱ 훈련생 실습 3분

저장하고 콘솔을 보세요. 위 정답과 같은 네 줄이 나와요. 틀린 줄이 있었다면 Day 01 4절을 다시 보세요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 5분

| 코드 | 뜻 | 배운 날 |
|---|---|---|
| `'3' + 4` | 문자열이 하나라도 있으면 `+`는 **이어 붙이기** | Day 01 |
| `typeof '39000'` | 따옴표가 있으면 숫자처럼 보여도 `string` | Day 01 |
| `10 % 4` | 10을 4로 나눈 **나머지** → 2 | Day 01 |

### ✍️ 따라 치기 — Step 2. 조건 고르기

⏱ 훈련생 실습 12분

`main.js` 맨 아래에 이어서 칩니다.

```js
const cartTotal = 48000;
const isMember = false;

if (cartTotal >= 50000 || isMember) {
  console.log('무료 배송');
} else {
  console.log('배송비 3,000원');
}
console.log(cartTotal >= 30000 && !isMember ? '쿠폰 가능' : '쿠폰 불가');
```

### 🤔 예상해 보기

⏱ 훈련생 실습 3분

두 줄이 나와요. 무엇과 무엇일까요? 먼저 적어 보세요.

<details>
<summary>정답 보기</summary>

```
배송비 3,000원
쿠폰 가능
```
- `48000 >= 50000`은 `false`, `isMember`도 `false` → `false || false` → `false` → `else`로
- `48000 >= 30000`은 `true`, `!isMember`는 `!false` → `true` → `true && true` → `'쿠폰 가능'`
</details>

### 한 줄씩 뜯어보기

⏱ 강사 설명 6분

| 코드 | 뜻 | 배운 날 |
|---|---|---|
| `\|\|` | 둘 중 **하나만** `true`여도 `true` | Day 02 |
| `&&` | **둘 다** `true`여야 `true` | Day 02 |
| `!isMember` | `false` ↔ `true` 뒤집기 | Day 02 |
| `조건 ? A : B` | 조건이 `true`면 A, 아니면 B | Day 02 |

### 🔧 바꿔보기

⏱ 훈련생 실습 4분

- Step 2의 `const isMember = false;`에서 `false`를 `true`로 고치면? → `무료 배송`, `쿠폰 불가` (회원이면 `||` 덕분에 무료 배송, 쿠폰 조건은 `!isMember`가 `false`가 되어 불가). 확인했으면 `false`로 돌려 두세요.

---

## 3. 손으로 풀기 ② — 반복·함수

> ⏱ [첫날 2~3교시] 강사 설명 총 8분 · 훈련생 실습 총 41분 (합계 49분)

### ✍️ 따라 치기 — Step 3. 반복 세기

⏱ 훈련생 실습 14분

`main.js` 맨 아래에 이어서 칩니다.

```js
let count = 0;
for (let i = 1; i <= 10; i++) {
  if (i % 3 === 0) {
    count += 1;
  }
}
console.log('3의 배수 개수:', count);
```

이어서 `while`도 칩니다.

```js
let stock = 5;
while (stock > 2) {
  stock = stock - 2;
}
console.log('남은 재고:', stock);
```

### 🤔 예상해 보기

⏱ 훈련생 실습 3분

두 줄의 숫자를 먼저 적어 보세요. `while`은 바퀴마다 `stock`이 어떻게 바뀌는지 표로 그려 보면 쉬워요.

<details>
<summary>정답 보기</summary>

```
3의 배수 개수: 3
남은 재고: 1
```
| 바퀴 | 시작 전 검사 `stock > 2` | 바퀴가 끝난 뒤 `stock` |
|---|---|---|
| 1 | `5 > 2` → `true` | 3 |
| 2 | `3 > 2` → `true` | 1 |
| 3 | `1 > 2` → `false` → 반복 끝 | (그대로 1) |
</details>

### 한 줄씩 뜯어보기

⏱ 강사 설명 5분

| 코드 | 뜻 | 배운 날 |
|---|---|---|
| `i % 3 === 0` | 3으로 나눈 나머지가 0 → 3의 배수 (3, 6, 9) | Day 02 |
| `count += 1` | `count = count + 1` | Day 02 |
| `while (stock > 2)` | 조건이 `true`인 **동안** 반복. 검사는 바퀴 **시작 전에** | Day 02 |

### ✍️ 따라 치기 — Step 4. 함수가 돌려주는 값

⏱ 훈련생 실습 17분

`main.js` 맨 아래에 이어서 칩니다. 먼저 배송비 함수:

```js
function getShippingFee(total) {
  if (total >= 50000) {
    return 0;
  }
  return 3000;
}
console.log(getShippingFee(50000), getShippingFee(49999));
```

이어서 함정 두 개:

```js
const doubleWrong = (number) => { number * 2; };
console.log(doubleWrong(5));

const label = '전체';
function getLabel() {
  const label = '상의';
  return label;
}
console.log(getLabel(), label);
```

### 🤔 예상해 보기

⏱ 훈련생 실습 3분

세 줄의 결과를 먼저 적어 보세요. 마지막 줄의 `label`은 무엇일까요?

<details>
<summary>정답 보기</summary>

```
0 3000
undefined
상의 전체
```
- `getShippingFee(50000)`: 50000은 "5만 원 **이상**"에 들어가요 → `return 0;`에서 함수가 **끝나고** 아래 `return 3000;`은 실행되지 않아요.
- `doubleWrong`: 중괄호 `{ }`를 썼는데 `return`이 없어요 → `undefined` (Day 03 Step 8의 함정)
- `getLabel()` 안의 `label`은 **함수 안에서 새로 만든 상자**예요. 밖의 `label`(`'전체'`)과 이름만 같고 다른 상자라서, 둘 다 그대로 나와요(스코프, Day 03 6절).
</details>

### 💡 왜 이렇게 쓸까?

⏱ 강사 설명 3분

`getShippingFee`처럼 "결과를 돌려주는 함수"를 만들어 두면, 오늘 5절 영수증에서 **그대로 다시** 불러 쓸 수 있어요. Figma 컴포넌트를 여러 화면에서 재사용하는 것과 같아요.

### 🔧 바꿔보기

⏱ 훈련생 실습 4분

- Step 4의 `if (total >= 50000)`에서 `>=`를 `>`로 고치면 `getShippingFee(50000)`은? → `3000` ("초과"가 되어 5만 원은 빠져요). 확인했으면 `>=`로 돌려 두세요.

---

## 4. 손으로 풀기 ③ — 배열·객체 (오늘의 중심)

> ⏱ [첫날 3~4교시] 강사 설명 총 9분 · 훈련생 실습 총 46분 (합계 55분)

### ✍️ 따라 치기 — Step 5. 배열 메서드 결과

⏱ 훈련생 실습 9분

`main.js` 맨 아래에 이어서 칩니다.

```js
const numbers = [10, 20, 30];
console.log(numbers[numbers.length - 1]);
console.log(numbers.map((number) => number / 10));
console.log(numbers.filter((number) => number > 15).length);
console.log(numbers.find((number) => number > 100));
```

### 🤔 예상해 보기

⏱ 훈련생 실습 3분

네 줄을 먼저 적어 보세요. `map`은 무엇을 돌려주고, `find`는 무엇을 돌려주는지 표(1절)로 확인하면서요.

<details>
<summary>정답 보기</summary>

```
30
[1, 2, 3]
2
undefined
```
(둘째 줄은 브라우저에 따라 `(3) [1, 2, 3]`처럼 개수가 함께 보이기도 해요.)
- `numbers.length - 1` = `2` → `numbers[2]` = `30` (마지막 번호는 **개수 − 1**)
- `filter`는 **배열**을 돌려주니 `.length`를 바로 붙일 수 있어요 → 20, 30 두 개
- 100보다 큰 수가 없으니 `find`는 `undefined`
</details>

### ✍️ 따라 치기 — Step 6. 상품 데이터 꺼내기

⏱ 훈련생 실습 13분

이번엔 `data.js`의 `products`를 써요. `main.js` 맨 아래에 이어서 칩니다. 첫 줄은 Day 03의 `formatPrice` 그대로예요.

```js
const formatPrice = (price) => `${price.toLocaleString('ko-KR')}원`;

const bottomPrices = products
  .filter((product) => product.category === '하의')
  .map((product) => product.price);
console.log(bottomPrices);
```

이어서 두 가지를 더 칩니다.

```js
console.log(products.find((product) => product.price === 59000).name);

const { name, price } = products[6];
console.log(`${name}: ${formatPrice(price)}`);
```

### 🤔 예상해 보기

⏱ 훈련생 실습 3분

`data.js`를 열어 데이터를 보면서 세 줄을 적어 보세요. 59000원짜리 상품은 **두 개**예요. `find`는 어느 것을 돌려줄까요?

<details>
<summary>정답 보기</summary>

```
[59000, 45000]
와이드 데님
미니 크로스백: 35,000원
```
- 하의는 와이드 데님(59000), 코튼 치노 팬츠(45000) → 가격만 뽑은 배열
- `find`는 조건에 맞는 것 중 **맨 앞의 하나**만 → id 3 와이드 데님 (id 5 캔버스 스니커즈는 못 만나요)
- `products[6]`은 **7번째** 상품 = 미니 크로스백
</details>

### 한 줄씩 뜯어보기

⏱ 강사 설명 6분

| 코드 | 뜻 | 배운 날 |
|---|---|---|
| `products.filter(...)` 다음 줄 `.map(...)` | **메서드 이어 쓰기.** `filter`가 돌려준 새 배열에 바로 `.map`을 붙였어요. 줄을 바꿔 써도 하나의 문장이에요 (끝의 `;`는 맨 마지막에 한 번) | Day 04 Step 14 |
| `.find(...).name` | `find`가 돌려준 **객체**에서 바로 `name` 꺼내기 | Day 04 Step 15 |
| `const { name, price } = products[6];` | 구조 분해 — 객체에서 같은 이름으로 꺼내기 | Day 04 Step 7 |

### 💥 일부러 틀려 보기

⏱ 훈련생 실습 5분

`main.js` 맨 아래에 이 한 줄을 쳐 보세요.

```js
console.log(products.find((product) => product.price === 99000).name);
```

```
Uncaught TypeError: Cannot read properties of undefined (reading 'name')
```
99000원 상품은 없어서 `find`가 `undefined`를 돌려줬고, `undefined`에서 `name`을 꺼내려 했어요. **실행 중 오류**라서 이 줄 **위**의 출력은 모두 정상으로 나와요(아래 줄만 멈춰요). 오류 줄 오른쪽의 `main.js:숫자`를 누르면 그 줄로 이동해요.
"점(`.`) 앞의 값이 `undefined`구나 → 왜 못 찾았지?"를 먼저 생각하세요. 확인했으면 이 줄은 **지워 주세요.**

### ✍️ 따라 치기 — Step 7. 복사본과 이름표

⏱ 훈련생 실습 10분

`main.js` 맨 아래에 이어서 칩니다. 오늘의 **함정 문제**예요.

```js
const original = { name: '린넨 셔츠', liked: false };
const copied = { ...original, liked: true };
const sameBox = original;

sameBox.liked = true;
console.log(original.liked, copied.liked);
```

### 🤔 예상해 보기

⏱ 훈련생 실습 3분

`original`은 한 번도 직접 고치지 않았어요. `original.liked`는 `false`일까요?

<details>
<summary>정답 보기</summary>

```
true true
```
- `copied`는 전개 연산자로 만든 **새 객체**예요. 원본과 따로 놀아요.
- `sameBox = original`은 복사가 아니에요. **같은 객체에 이름표를 하나 더 붙인 것**이에요. 그래서 `sameBox.liked`를 바꾸면 `original`로 봐도 바뀌어 있어요.

```
 original ─┐
           ├──▶ { name: '린넨 셔츠', liked: true }   ← 객체는 하나
 sameBox ──┘
 copied ──────▶ { name: '린넨 셔츠', liked: true }   ← 따로 만든 새 객체
```
Figma로 치면 `copied`는 **Duplicate**(복제본), `sameBox`는 같은 레이어를 가리키는 **다른 이름**이에요.
</details>

### 💡 왜 이렇게 쓸까?

⏱ 강사 설명 3분

React(Day 13~)에서 상태를 바꿀 때 `{ ...product, liked: true }`처럼 **새 객체**를 만드는 이유가 바로 이거예요. `=`로 옮겨 담기만 하면 원본까지 함께 바뀌어서, "무엇이 바뀌었는지" 알아채기 어려워요.

---

## 5. 작은 실습 — 장바구니 영수증

> ⏱ [첫날 4교시~둘째 날 2교시] 강사 설명 총 15분 · 훈련생 실습 총 61분 (합계 76분)

### 개념 이해

⏱ 강사 설명 3분

쇼핑몰 장바구니는 상품 정보를 통째로 들고 있지 않아요. **"몇 번 상품을 몇 개"** 만 기억하고, 이름·가격은 상품 목록에서 **찾아서** 붙여요. 디자인 시스템에서 화면은 컴포넌트 **이름만** 쓰고, 실제 모양은 라이브러리에서 가져오는 것과 같아요.

```
 cartItems (장바구니)                products (상품 목록, data.js)
 { productId: 1, quantity: 2 }  ──find──▶ { id: 1, name: '린넨 셔츠', price: 39000 ... }
 { productId: 7, quantity: 1 }  ──find──▶ { id: 7, name: '미니 크로스백', price: 35000 ... }
                  │
                 map ▼
 cartLines: { name: '린넨 셔츠', quantity: 2, lineTotal: 78000 }, ...
```

### ✍️ 따라 치기 — Step 8. 장바구니 데이터 만들기

⏱ 훈련생 실습 9분

`main.js` 맨 아래에 이어서 칩니다.

```js
const cartItems = [
  { productId: 1, quantity: 2 },
  { productId: 7, quantity: 1 }
];
console.log('장바구니 줄 수:', cartItems.length);
```

### 🔍 결과 확인

⏱ 훈련생 실습 3분

`장바구니 줄 수: 2`

### ✍️ 따라 치기 — Step 9. 상품 정보 붙이기

⏱ 훈련생 실습 12분

`main.js` 맨 아래에 이어서 칩니다. `map` 안에서 `find`를 써요.

```js
const cartLines = cartItems.map((item) => {
  const product = products.find((product) => product.id === item.productId);
  return {
    name: product.name,
    quantity: item.quantity,
    lineTotal: product.price * item.quantity
  };
});
console.log(cartLines[0]);
```

### 🔍 결과 확인

⏱ 훈련생 실습 3분

```
{name: '린넨 셔츠', quantity: 2, lineTotal: 78000}
```
(브라우저에 따라 앞에 `▶`가 붙거나 띄어쓰기가 조금 달라 보여요.)

### 한 줄씩 뜯어보기

⏱ 강사 설명 7분

| 코드 | 뜻 |
|---|---|
| `cartItems.map((item) => { ... })` | 장바구니 줄 하나(`item`)마다 콜백 실행 → 돌려준 객체로 **새 배열** |
| `products.find((product) => product.id === item.productId)` | 그 줄의 상품 번호와 `id`가 같은 상품 **하나** 찾기 |
| `return { name: ..., quantity: ..., lineTotal: ... };` | 화면(영수증)에 필요한 값만 모은 **새 객체** 돌려주기. `{ }` 블록을 썼으니 `return`이 꼭 필요해요 |
| 콜백 안의 `const product` | 바퀴마다 새로 만드는 이름이라 `const`. 콜백 매개변수 `(product) =>`와 이름이 같아도, `find` 콜백 안에서만 통하는 이름이라 괜찮아요(스코프) |

### 💥 일부러 틀려 보기

⏱ 훈련생 실습 4분

Step 8의 `{ productId: 7, quantity: 1 }`에서 **7을 99로** 고치고 저장해 보세요.

```
Uncaught TypeError: Cannot read properties of undefined (reading 'name')
```
99번 상품이 없어서 `find`가 `undefined`를 돌려줬고, `product.name`에서 멈췄어요. Step 6 틀려 보기와 **같은 메시지**죠? 메시지가 같으면 원인도 같은 경우가 많아요. 이번엔 실행 중 오류가 Step 9에서 나서, Step 9 아래(Step 10~)의 출력이 전부 멈춰요. 확인했으면 **7로 돌려 두세요.**

### ✍️ 따라 치기 — Step 10. 줄마다 출력하기

⏱ 훈련생 실습 7분

`main.js` 맨 아래에 이어서 칩니다.

```js
cartLines.forEach((line) => {
  console.log(`${line.name} x ${line.quantity} = ${formatPrice(line.lineTotal)}`);
});
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

```
린넨 셔츠 x 2 = 78,000원
미니 크로스백 x 1 = 35,000원
```

### ✍️ 따라 치기 — Step 11. 합계와 배송비

⏱ 훈련생 실습 11분

`main.js` 맨 아래에 이어서 칩니다. 먼저 합계:

```js
let subtotal = 0;
for (const line of cartLines) {
  subtotal += line.lineTotal;
}
```

이어서 Step 4의 `getShippingFee`를 다시 불러 써요.

```js
const shippingFee = getShippingFee(subtotal);
console.log(`상품 합계: ${formatPrice(subtotal)}`);
console.log(`배송비: ${formatPrice(shippingFee)}`);
console.log(`결제 금액: ${formatPrice(subtotal + shippingFee)}`);
```

### 🤔 예상해 보기

⏱ 훈련생 실습 3분

세 줄을 먼저 적어 보세요. 78,000 + 35,000은 5만 원 이상일까요?

### 🔍 결과 확인

⏱ 훈련생 실습 2분

```
상품 합계: 113,000원
배송비: 0원
결제 금액: 113,000원
```

### 한 줄씩 뜯어보기

⏱ 강사 설명 5분

| 코드 | 뜻 | 배운 날 |
|---|---|---|
| `let subtotal = 0;` (반복 **밖**) | 더해 갈 상자. 안에 만들면 바퀴마다 0으로 돌아가요 | Day 02 Step 9 |
| `subtotal += line.lineTotal;` | 줄 금액을 하나씩 더하기 | Day 02 |
| `getShippingFee(subtotal)` | Step 4에서 만든 함수 **재사용** | Day 03 |

### 🔧 바꿔보기

⏱ 훈련생 실습 5분

- Step 4 `getShippingFee`의 `if (total >= 50000)`에서 **50000을 150000으로** 고치면? → `배송비: 3,000원`, `결제 금액: 116,000원` (그리고 Step 4의 `0 3000` 줄도 `3000 3000`으로 바뀌어요. 같은 함수를 쓰는 곳이 **모두** 바뀌죠?) 확인했으면 50000으로 돌려 두세요.
- Step 8의 `{ productId: 1, quantity: 2 }`에서 **2를 3으로** 고치면? → `린넨 셔츠 x 3 = 117,000원`, `상품 합계: 152,000원`. 확인했으면 2로 돌려 두세요.

---

## 실습 과제

> ⏱ [둘째 날 2~4교시] 훈련생 실습 117분

### 기본 과제 — 상품 데이터 가공하기

⏱ 훈련생 실습 74분

> 🔴 **AI 없이** 해요 · 막히면 🟡 "정답 말고 **힌트만** 줘"

강의 자료의 `day04a-review/exercises/` 폴더를 VS Code로 열고(**File → Open Folder…**) `exercise.js`의 **TODO** 를 순서대로 채우세요. `index.html`을 Live Server로 열고 콘솔로 확인합니다.
`// TODO` 로 시작하는 줄은 주석이에요. 지우지 말고, **그 아래 빈 줄에** 코드를 치세요. `products`는 `data.js`에 있으니 다시 만들지 마세요.

할 일 요약:
1. `formatPrice`를 화살표 함수로 만들기
2. 카테고리 4개마다 상품 개수 출력하기 (`forEach` + `filter` + `length`)
3. 평균 가격 구하기 (`for...of` + `+=`, 결과 `50,500원`)
4. 가장 비싼 상품 찾기 (`let` + `for...of` + `if`)
5. 4만 원 미만 상품만 20% 내린 복사본 배열 만들기 (`filter` + `map` + 전개)
6. 원본 가격이 그대로인지 확인하기

### 도전 과제 — 장바구니 함수 세트

⏱ 훈련생 실습 23분

> 🟢 **AI 써도 돼요** — 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 해요

`exercises/challenge.js`에 직접 설계해 보세요. (힌트만 있어요!)
- 먼저 `exercises/index.html`을 열어 `<!-- <script src="challenge.js"></script> -->` 줄에서 **`<!--` 와 `-->` 를 지워야** challenge.js가 실행돼요.
- 두 파일은 한 페이지에서 함께 실행되므로 `products`, `formatPrice`는 그대로 쓸 수 있어요. 대신 기본 과제에서 만든 이름(`formatPrice`, `categories`, `totalPrice`, `averagePrice`, `mostExpensive`, `saleProducts`)은 **다시 만들지 마세요.**
- 장바구니에 담는 `addToCart`(원본은 그대로, **새 배열** 돌려주기), 합계를 구하는 `getCartTotal`, 영수증을 출력하는 `printReceipt`
- 확인: 8번 → 8번 → 2번 순서로 담으면 `결제 금액: 107,000원`, 7번만 담으면 `결제 금액: 38,000원`

정답은 `solutions/` 폴더에 있어요. **먼저 스스로 끝까지 해 본 다음** 비교하세요.

### 🤖 AI 실무 — 배열 메서드 퀴즈와 채점 검증

⏱ 훈련생 실습 20분

> 🟢 **AI 써요** — 이 회차의 🔴 과제(따라 치기·기본 과제)를 **AI 없이** 끝낸 뒤에 해요. 일하는 순서는 [AI 실무 7단계](../../docs/AI-실무-설계.md#ai-실무-7단계) 그대로예요. [로드맵](../../docs/AI-실무-설계.md#2-여섯-단계-로드맵)에서는 **2단계 · AI와 짝 디버깅** 이에요.

| 도구 | AI 역할 | 오늘 익히는 실무 기술 |
|---|---|---|
| Claude · ChatGPT · Gemini 중 하나 (무료 플랜 가능) | 출제자 | AI 채점도 **실행으로 확인**하기 |

1. **맥락 주기**: 오늘 복습한 메서드 목록(map, filter, find…)을 줘요.
2. **요청(사양)**: 아래를 그대로 입력해요.

```text
이 메서드로 결과 예측 문제 5개를 내 줘. 답은 숨기고, 내가 답하면 채점해 줘.
```

3. **검증**: 문제를 콘솔에 **그대로 실행**해 AI 채점이 맞았는지 확인해요.
4. **기록**: AI 사용 기록 3칸(맡긴 것 / 내가 고친 것 / 한 줄씩 설명할 수 있나?)을 채워요.

---

## 자주 나는 오류

> ⏱ [둘째 날 4교시] 강사 설명 8분

| 증상 (콘솔 메시지) | 원인 | 해결 |
|---|---|---|
| `Uncaught TypeError: Cannot read properties of undefined (reading 'name')` (오류 줄 **아래만** 멈춤) | `find`가 못 찾아 `undefined`를 돌려줌 (없는 `id`, 비교 값 오타) | 점 앞의 값을 `console.log`로 찍어 확인. 데이터의 `id`·글자와 똑같은지 보기 |
| `Uncaught SyntaxError: Identifier 'products' has already been declared` (**다른 출력도 전부 사라짐**) | `data.js`에 있는 `products`를 `main.js`에서 또 만듦 (같은 페이지의 `<script>`는 이름 공간을 같이 씀) | 새 이름을 쓰거나, 이미 있는 것을 그대로 쓰기 |
| `Uncaught ReferenceError: products is not defined` (오류 줄 **아래만** 멈춤) | `data.js`를 안 복사했거나, `<script src="data.js">`가 `main.js`보다 아래 있음 | `data.js` 줄을 `main.js` 위에 |
| `Uncaught SyntaxError: Unexpected identifier 'liked'` (**다른 출력도 전부 사라짐**) | 객체 속성 사이 쉼표를 빠뜨림 (`{ name: '린넨 셔츠' liked: false }`) | 속성 사이마다 `,` |
| `Uncaught TypeError: products.fliter is not a function` (오류 줄 **아래만** 멈춤) | 메서드 이름 오타 | `filter`, `forEach`(E 대문자) 철자 확인 |
| `Uncaught TypeError: Assignment to constant variable.` (오류 줄 **아래만** 멈춤) | `const subtotal = 0;`으로 만들고 `+=` 함 | 바뀌는 값은 `let` |
| 결과가 `undefined` (오류 없음) | 화살표 함수에 `{ }`를 쓰고 `return`을 빠뜨림 | `return` 쓰기 또는 `{ }` 빼기 |
| 원본까지 바뀌어 버림 (오류 없음) | `const sameBox = original;`처럼 `=`로 옮겨 담고 고침 | `{ ...original, 바꿀것: 값 }`으로 복사본 만들기 |

## 오늘의 체크리스트

> ⏱ [둘째 날 4교시] 훈련생 실습 5분

- [ ] `'3' + 4 + 5`와 `3 + 4 + '5'`의 결과가 왜 다른지 설명할 수 있다
- [ ] `return`을 만나면 함수가 끝난다는 것을 알고, `return`이 없으면 왜 `undefined`인지 말할 수 있다
- [ ] `map`·`filter`·`find`가 각각 무엇을(배열/배열/하나) 돌려주는지 말할 수 있다
- [ ] `{ ...original }`과 `= original`의 차이를 그림으로 설명할 수 있다
- [ ] 장바구니 줄에 `find`로 상품 정보를 붙여 합계를 구할 수 있다
- [ ] 오늘 손으로 풀다 틀린 문제에 표시하고, 그 단원(Day 01~04)을 다시 봤다

## 다음 시간 예고

> ⏱ [둘째 날 4교시] 강사 설명 3분

오늘까지는 결과를 **콘솔**에만 찍었어요. 다음 시간(Day 05)에는 드디어 **화면**을 바꿔요! **DOM**을 배워서 오늘 다룬 `products` 배열을 `map`으로 **상품 카드 목록**으로 바꿔 그려 봅니다. 오늘 연습한 "배열 → 새 배열"이 "배열 → 카드 목록"으로 바로 이어져요.
