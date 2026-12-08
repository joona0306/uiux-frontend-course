# Day 04. 배열과 객체 — 상품 목록 데이터 다루기

> 📅 과정 65~66일차 · [218일 목차](../../README.md)

> 🤖 **AI 사용**: 🔴 따라 치기·실습 과제는 **AI 없이** · 🟡 막히면 "정답 코드 말고 **힌트만** 줘"로 묻기 · 🟢 도전 과제는 AI를 써도 돼요. 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 내 것이에요 ([왜?](../../00-web/w01-start/README.md#ai를-쓰는-규칙))

> ⏱ **수업 시간**(예정): 이 회차는 **이틀**이에요(하루 4교시, 교시마다 수업 50분 + 쉬는 시간 10분). 강사 설명 총 105분 · 훈련생 실습 총 295분 = 수업 400분. 어느 날 몇 교시에 하는지는 절 제목 아래 `[첫날 N교시]` 를 보세요. 늦어져도 괜찮아요 — 기본 과제까지가 목표예요

> 상품 카드 하나는 이름·가격·이미지 같은 **속성 묶음(객체)** 이고, 상품 목록은 그 카드들이 **줄지어 선 것(배열)** 이에요.
> 오늘은 쇼핑몰 상품 8개를 코드로 담고, 거르고(`filter`), 바꾸고(`map`), 찾는(`find`) 법을 배웁니다. Day 05~08 상품 카드 앱과 React에서 **오늘 문법을 그대로** 써요.

> ✍️ **오늘의 약속**: 코드는 복사하지 말고 **직접 쳐 보세요.** 오타가 나고 그걸 고치는 과정이 공부입니다.
> 막히면 `examples/` 폴더의 완성본과 **한 줄씩** 비교해 보세요.

## 오늘의 목표

> ⏱ [첫날 1교시] 강사 설명 3분

- [ ] 상품 객체 여러 개를 담은 배열을 만들고, `products[0].name` 처럼 원하는 값을 꺼낼 수 있다.
- [ ] `for...of`, `forEach`, `map`, `filter`, `find` 중 상황에 맞는 것을 골라 쓸 수 있다.
- [ ] 구조 분해와 전개 연산자(`...`)로 값을 꺼내고, 원본을 바꾸지 않은 복사본을 만들 수 있다.

## 오늘 쓰는 말 (용어 사전)

> ⏱ [첫날 1교시] 강사 설명 5분

| 용어 | 쉬운 뜻 |
|---|---|
| 배열 (Array, 어레이) | 값 여러 개를 **순서대로** 담은 목록. `[ ]` 대괄호로 만든다 |
| 요소 (Element) | 배열 안에 든 값 하나하나 |
| 인덱스 (Index) | 배열 안 자리 번호. **0부터** 센다 |
| `length` (렝스) | 배열에 든 요소 개수 |
| `push` (푸시) | 배열 맨 끝에 요소를 밀어 넣는 메서드. **원본 배열이 바뀐다** |
| `includes` (인클루즈) | 문자열 메서드. 그 글자가 **들어 있으면** `true`. `'캔버스 토트백'.includes('토트')` → `true` |
| 객체 (Object, 오브젝트) | 이름표가 붙은 값 묶음. `{ }` 중괄호로 만든다. Figma 레이어의 속성 패널 같은 것 |
| 속성 (Property, 프로퍼티) | 객체 안의 `이름: 값` 한 쌍. `price: 39000` |
| 키 (Key) | 속성의 이름 부분. `price` |
| 점 표기법 | `shirt.price` 처럼 점(`.`)으로 객체 안의 값을 꺼내는 방법 |
| `for...of` (포 오브) | 배열의 요소를 처음부터 끝까지 **하나씩 꺼내는** 반복문 |
| 구조 분해 (Destructuring) | 객체·배열 안의 값을 **같은 이름의 변수로 한 번에 꺼내기**. `const { name } = shirt;` |
| 전개 연산자 (Spread, 스프레드) `...` | 배열·객체 안의 내용물을 **펼쳐서** 새 배열·객체에 쏟아 넣기 |
| 콜백 함수 (Callback) | 다른 함수에 **넘겨주는 함수**. "요소 하나마다 이걸 해 줘"라는 부탁서 |
| `forEach` / `map` / `filter` / `find` | 배열이 가진 메서드. 각각 하나씩 실행 / 바꾼 새 배열 / 거른 새 배열 / 하나 찾기 |
| 원본 (Original) | 처음 만든 배열·객체. 오늘은 "원본을 바꾸지 않기"가 중요해요 |

---

## 준비하기

> ⏱ [첫날 1교시] 강사 설명 총 4분 · 훈련생 실습 총 8분 (합계 12분)

1. 바탕화면(또는 수업 폴더)에 `js-day04` 폴더를 새로 만듭니다.
2. VS Code 메뉴 **File → Open Folder…** 로 `js-day04` 폴더를 엽니다.
3. 왼쪽 탐색기에서 **새 파일** 아이콘을 눌러 `index.html`, `main.js` 두 파일을 만듭니다.

```
js-day04/
├─ index.html
└─ main.js
```

4. `index.html`에 아래를 칩니다. (Day 03과 같아요. 제목만 `Day 04`)

```html
<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <title>JS Day 04</title>
</head>
<body>
  <h1>콘솔을 열어 보세요</h1>

  <script src="main.js"></script>
</body>
</html>
```

5. `index.html`을 마우스 오른쪽 버튼 → **Open with Live Server** 로 열고, **F12 → Console** 탭을 열어 둡니다.

> 오늘도 모든 Step은 따로 말이 없으면 **`main.js` 맨 아래에 이어서** 칩니다. 앞에서 친 코드는 지우지 마세요.

---

> 🔴 여기부터 실습 과제까지 **따라 치기는 AI 없이** · 막히면 🟡 "정답 말고 **힌트만** 줘"

## 1. 배열 — 값을 줄 세워 담기

> ⏱ [첫날 1~2교시] 강사 설명 총 11분 · 훈련생 실습 총 25분 (합계 36분)

### 개념 이해

⏱ 강사 설명 3분

Figma에서 Auto Layout 프레임 안에 카드들이 **순서대로** 놓여 있죠? 배열은 값들을 그렇게 **한 줄로 세운 목록**이에요.

```
 categories = [ '상의', '하의', '신발', '가방' ]
 자리 번호(인덱스)  0       1       2       3
```

> ⚠️ 번호는 **0부터** 셉니다. 첫 번째는 `[0]`, 네 번째는 `[3]`. 요소가 4개면 마지막 번호는 `4 - 1 = 3`이에요.

### ✍️ 따라 치기 — Step 1. 배열 만들기

⏱ 훈련생 실습 8분

`main.js`에 칩니다.

```js
const categories = ['상의', '하의', '신발', '가방'];

console.log(categories);
console.log(categories[0]);
console.log(categories[3]);
console.log(categories.length);
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

```
['상의', '하의', '신발', '가방']
상의
가방
4
```
첫 줄은 배열 전체예요. 앞에 개수 `(4)`가 함께 보이기도 하고, 왼쪽 ▶를 눌러 펼치면 **번호(0~3)와 값**을 함께 볼 수 있어요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 4분

| 코드 | 뜻 |
|---|---|
| `[ ... ]` | 대괄호 = 배열. 요소는 **쉼표**로 구분 |
| `categories[0]` | 0번 자리의 값 꺼내기 |
| `categories.length` | 요소 개수 (번호가 아니라 **개수**라 4) |

### 🤔 예상해 보기

⏱ 훈련생 실습 2분

`console.log(categories[4]);` 를 `main.js` 맨 아래에 쳐 보세요. 저장하기 전에, 무엇이 나올지 먼저 적어 보세요.

<details>
<summary>정답 보기</summary>

`undefined` — 4번 자리에는 아무것도 없어요(0~3까지만 있음). 오류가 아니라 "비어 있음"으로 나와요. 확인했으면 이 줄은 **지워 주세요.**
</details>

### ✍️ 따라 치기 — Step 2. 배열에 추가하기

⏱ 훈련생 실습 8분

`main.js` 맨 아래에 이어서 칩니다.

```js
const cart = [];

cart.push('린넨 셔츠');
cart.push('와이드 데님');
console.log(cart);
console.log(cart.length);
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

```
['린넨 셔츠', '와이드 데님']
2
```

### 한 줄씩 뜯어보기

⏱ 강사 설명 4분

| 코드 | 뜻 |
|---|---|
| `const cart = [];` | 빈 배열 만들기 |
| `cart.push('...')` | 배열 **맨 끝에** 요소 추가 (push = 밀어 넣다) |

> 💡 `const`인데 내용이 바뀌어도 되나요? → 네. `const`는 "**상자를 다른 상자로 바꿔치기**"를 막을 뿐, 상자 안의 내용물을 넣고 빼는 건 막지 않아요. (`cart = ['다른 배열'];` 처럼 통째로 바꾸면 `Assignment to constant variable.` 오류)

### 🔧 바꿔보기

⏱ 훈련생 실습 3분

- Step 2의 `console.log(cart);` 줄 **위에** `cart.push('캔버스 토트백');` 을 한 줄 넣어 보세요. → 배열에 3개, `length`는 3. 확인했으면 그 줄을 지워 두세요.

---

## 2. 객체 — 이름표 붙은 값 묶음

> ⏱ [첫날 2교시] 강사 설명 총 10분 · 훈련생 실습 총 25분 (합계 35분)

### 개념 이해

⏱ 강사 설명 6분

Figma에서 레이어를 선택하면 오른쪽 속성 패널에 `W: 400`, `H: 300`, `Fill: #FFFFFF` 처럼 **이름: 값**이 쭉 나오죠? 객체가 바로 그 모양이에요.

| 상품 카드 | 객체 속성 |
|---|---|
| 상품 번호 | `id: 1` |
| 상품 이름 | `name: '린넨 셔츠'` |
| 분류 | `category: '상의'` |
| 가격 | `price: 39000` |
| 사진 주소 | `image: 'images/shirt.jpg'` |
| 좋아요 눌렀나 | `liked: false` |

배열은 **번호**로 꺼내고(`[0]`), 객체는 **이름**으로 꺼내요(`.price`).

### ✍️ 따라 치기 — Step 3. 객체 만들기

⏱ 훈련생 실습 10분

`main.js` 맨 아래에 이어서 칩니다.

```js
const shirt = {
  id: 1,
  name: '린넨 셔츠',
  category: '상의',
  price: 39000,
  image: 'images/shirt.jpg',
  liked: false
};
```

이어서 두 줄을 칩니다.

```js
console.log(shirt.name);
console.log(shirt.price);
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

```
린넨 셔츠
39000
```

### 한 줄씩 뜯어보기

⏱ 강사 설명 4분

| 코드 | 뜻 |
|---|---|
| `{ ... }` | 중괄호 = 객체 |
| `name: '린넨 셔츠',` | 키(`name`) + 콜론(`:`) + 값. 속성끼리는 **쉼표**로 구분 |
| `liked: false` | 마지막 속성 뒤의 쉼표는 있어도 없어도 돼요 |
| `shirt.name` | `shirt` 객체에서 `name` 값 꺼내기 |

### ✍️ 따라 치기 — Step 4. 객체 값 바꾸기

⏱ 훈련생 실습 6분

`main.js` 맨 아래에 이어서 칩니다.

```js
console.log('바꾸기 전:', shirt.liked);
shirt.liked = true;
console.log('바꾼 후:', shirt.liked);
```

### 🔍 결과 확인

⏱ 훈련생 실습 3분

```
바꾸기 전: false
바꾼 후: true
```
하트 버튼을 누른 것처럼 `liked`가 바뀌었어요. 배열의 `push`처럼, `const` 객체도 **안의 값**은 바꿀 수 있어요.

> 💡 `console.log(shirt)` 처럼 객체 **전체**를 출력한 뒤에 값을 바꾸면, 나중에 콘솔에서 ▶를 펼쳤을 때 **바뀐 뒤의 값**이 보일 수 있어요(펼치는 순간의 값을 보여 주기 때문). 그래서 오늘은 값이 바뀌는 걸 확인할 때 `shirt.liked` 처럼 **속성 하나씩** 출력해요.

### 🔧 바꿔보기

⏱ 훈련생 실습 4분

- `main.js` 맨 아래에 `shirt.price = 35000;` 과 `console.log(shirt.price);` 를 쳐 보세요. → `35000` (세일가로 바꾸기). 확인했으면 두 줄을 지워 두세요.
- `console.log(shirt.color);` 처럼 **없는 속성**을 꺼내면? → `undefined` (오류 아님). 확인했으면 지워 두세요.

---

## 3. 객체 배열 — 상품 목록 데이터

> ⏱ [첫날 2~3교시] 강사 설명 총 6분 · 훈련생 실습 총 19분 (합계 25분)

### 개념 이해

⏱ 강사 설명 2분

실제 쇼핑몰 데이터는 **객체(상품 하나)들이 든 배열(목록)** 이에요. Day 07부터 파일(`products.json`)에서 불러올 데이터가 바로 이 모양이고, Day 08 앱과 React에서도 같은 데이터를 써요.

```
 products = [
   { id: 1, name: '린넨 셔츠', ... },     ← products[0]
   { id: 2, name: '오버핏 니트', ... },   ← products[1]
   ...
   { id: 8, name: '캔버스 토트백', ... }  ← products[7]
 ]
```

### ✍️ 따라 치기 — Step 5. 상품 목록 데이터 만들기

⏱ 훈련생 실습 12분

`main.js` 맨 아래에 이어서 칩니다. 상품 하나를 **한 줄**에 쓰고, 줄 끝에 쉼표를 붙여요(마지막 줄 제외).
> 📝 **이 Step만 예외**: 첫 줄 `const products = [`, id 1·2 상품 두 줄, 마지막 `];` 는 직접 치고, **id 3~8 상품 여섯 줄**은 `examples/main.js`의 Step 5에서 **복사해도 됩니다.** (데이터 입력은 오늘의 공부가 아니에요. 단, 따옴표·쉼표·중괄호 모양은 꼭 눈으로 확인하세요.)

```js
const products = [
  { id: 1, name: '린넨 셔츠', category: '상의', price: 39000, image: 'images/shirt.jpg', liked: false },
  { id: 2, name: '오버핏 니트', category: '상의', price: 49000, image: 'images/knit.jpg', liked: false },
  { id: 3, name: '와이드 데님', category: '하의', price: 59000, image: 'images/denim.jpg', liked: false },
  { id: 4, name: '코튼 치노 팬츠', category: '하의', price: 45000, image: 'images/chino.jpg', liked: false },
  { id: 5, name: '캔버스 스니커즈', category: '신발', price: 59000, image: 'images/sneakers.jpg', liked: false },
  { id: 6, name: '레더 로퍼', category: '신발', price: 89000, image: 'images/loafer.jpg', liked: false },
  { id: 7, name: '미니 크로스백', category: '가방', price: 35000, image: 'images/crossbag.jpg', liked: false },
  { id: 8, name: '캔버스 토트백', category: '가방', price: 29000, image: 'images/tote.jpg', liked: false }
];
```

이어서 세 줄을 칩니다.

```js
console.log(products.length);
console.log(products[0].name);
console.log(products[7].price);
```

### 🤔 예상해 보기

⏱ 훈련생 실습 2분

세 줄의 결과를 먼저 적어 보세요.

### 🔍 결과 확인

⏱ 훈련생 실습 2분

```
8
린넨 셔츠
29000
```

### 한 줄씩 뜯어보기

⏱ 강사 설명 4분

| 코드 | 뜻 |
|---|---|
| `products[0]` | 0번 자리의 **객체**(린넨 셔츠 상품 전체) |
| `products[0].name` | 그 객체의 `name` → 배열 번호로 꺼내고, 이어서 점으로 꺼내기 |
| `products[7].price` | 8번째 상품의 가격 |

### 🔧 바꿔보기

⏱ 훈련생 실습 3분

- `main.js` 맨 아래에 `console.log(products[4].category);` 를 쳐 보세요. 무엇이 나올까요? → `신발` (5번째 상품, 캔버스 스니커즈)

---

## 4. for...of — 하나씩 꺼내기

> ⏱ [첫날 3교시] 강사 설명 총 7분 · 훈련생 실습 총 9분 (합계 16분)

### 개념 이해

⏱ 강사 설명 2분

Day 02의 `for (let i = 1; i <= 9; i++)` 는 **번호**를 세며 반복했어요. 배열은 `for...of`로 **요소를 바로** 하나씩 꺼낼 수 있어요. 번호 계산이 필요 없어 훨씬 간단해요.

```js
for (const 요소이름 of 배열) {
  // 요소 하나마다 실행
}
```
(읽기만 하세요.)

### ✍️ 따라 치기 — Step 6. for...of로 하나씩 꺼내기

⏱ 훈련생 실습 7분

먼저 Day 03에서 만든 가격 포맷 함수를 다시 만들어요. `main.js` 맨 아래에 이어서 칩니다.

```js
const formatPrice = (price) => `${price.toLocaleString('ko-KR')}원`;

for (const product of products) {
  console.log(`${product.name} - ${formatPrice(product.price)}`);
}
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

```
린넨 셔츠 - 39,000원
오버핏 니트 - 49,000원
...
캔버스 토트백 - 29,000원
```
(8줄)

### 한 줄씩 뜯어보기

⏱ 강사 설명 5분

| 코드 | 뜻 |
|---|---|
| `for (const product of products)` | `products`에서 요소를 하나씩 꺼내 `product`라는 이름으로 부름. 한 바퀴마다 새 이름이라 `const` |
| `product.name` | 이번 바퀴에 꺼낸 상품의 이름 |
| 이름 짓기 | 배열은 **복수형**(`products`), 꺼낸 하나는 **단수형**(`product`)으로 지으면 읽기 쉬워요 |

이어서 Day 02 Step 9처럼 **모든 가격을 더해** 봅시다. `main.js` 맨 아래에 이어서 칩니다.

```js
let totalPrice = 0;

for (const product of products) {
  totalPrice += product.price;
}

console.log('전체 상품 가격 합:', formatPrice(totalPrice));
```

결과: `전체 상품 가격 합: 404,000원`

---

## 5. 구조 분해 — 한 번에 꺼내기

> ⏱ [첫날 3~4교시] 강사 설명 총 12분 · 훈련생 실습 총 28분 (합계 40분)

### 개념 이해

⏱ 강사 설명 4분

`shirt.category`, `shirt.liked` 처럼 매번 `shirt.`를 쓰기 번거롭죠? **구조 분해**는 객체에서 필요한 속성을 **같은 이름의 변수로 한 번에** 꺼내요.

| 하나씩 꺼내기 | 구조 분해 |
|---|---|
| `const category = shirt.category;`<br>`const liked = shirt.liked;` | `const { category, liked } = shirt;` |

### ✍️ 따라 치기 — Step 7. 객체 구조 분해

⏱ 훈련생 실습 6분

`main.js` 맨 아래에 이어서 칩니다.

```js
const { category, liked } = shirt;

console.log(category, liked);
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

`상의 true` — Step 4에서 `liked`를 `true`로 바꿨으니 `true`예요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 4분

| 코드 | 뜻 |
|---|---|
| `const { ... } = shirt;` | `=` 왼쪽의 중괄호는 "객체를 만든다"가 아니라 "**객체에서 꺼낸다**" |
| `{ category, liked }` | 꺼낼 **속성 이름**. 객체의 키 이름과 **똑같이** 써야 해요 (순서는 상관없음) |

> 💡 **없는 속성은 `undefined` — 기본값을 줄 수 있어요.** `shirt` 에는 `stock`(재고) 속성이 없어요. 없는 속성을 꺼내면 `undefined` 가 들어가요. 이름 뒤에 `= 값` 을 붙이면, 속성이 **없을 때만** 그 값을 써요(이것을 **기본값**이라고 해요). (읽기만 하세요. 직접 쳐 보는 건 아래 🔧 바꿔보기에서 해요.)
> ```js
> const { name, stock = 10 } = shirt;
> console.log(name, stock); // 린넨 셔츠 10
> ```
> `shirt` 에 `stock: 3` 이 있었다면 `3` 이 나와요. 기본값은 "없을 때 대신 쓸 값"이에요.

### ✍️ 따라 치기 — Step 8. 배열 구조 분해

⏱ 훈련생 실습 6분

배열도 구조 분해할 수 있어요. 배열은 이름이 아니라 **순서대로** 꺼내요. `main.js` 맨 아래에 이어서 칩니다.

```js
const [firstCategory, secondCategory] = categories;

console.log(firstCategory, secondCategory);
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

`상의 하의` — 0번, 1번 요소가 순서대로 들어갔어요. 배열은 순서로 꺼내니 이름은 자유롭게 지어도 돼요.

> 💡 React에서 매일 쓰는 `const [count, setCount] = useState(0);` 이 바로 이 **배열 구조 분해**예요. (Day 13에서 만나요)

### ✍️ 따라 치기 — Step 9. 매개변수에서 구조 분해

⏱ 훈련생 실습 7분

함수가 객체를 받을 때, **매개변수 자리에서 바로** 구조 분해할 수 있어요. `main.js` 맨 아래에 이어서 칩니다.

```js
const makeCardText = ({ name, category, price }) => `[${category}] ${name} ${formatPrice(price)}`;

console.log(makeCardText(products[0]));
console.log(makeCardText(products[5]));
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

```
[상의] 린넨 셔츠 39,000원
[신발] 레더 로퍼 89,000원
```
상품 객체 하나를 통째로 넘기면, 함수가 필요한 속성만 꺼내 썼어요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 4분

| 코드 | 뜻 |
|---|---|
| `({ name, category, price }) =>` | "객체를 받아서 그 안의 `name`, `category`, `price`를 바로 꺼내 쓸게요" |
| 바깥 괄호 `( )` | 매개변수 자리. 그 안의 `{ }` 는 구조 분해 |

> 💡 React 컴포넌트가 정확히 이 모양이에요: `function ProductCard({ name, price }) { ... }` (Day 12에서 만나요). Step 7에서 바깥에 만든 `category`와 이름이 같아도 괜찮은 이유는 Day 03의 **스코프**예요. 매개변수는 함수 안에서만 통하는 이름이에요.

### 🔧 바꿔보기

⏱ 훈련생 실습 3분

- 새 이름으로 함수를 만들어 보세요. `main.js` 맨 아래에 칩니다.
  ```js
  const makeShortText = ({ name, price }) => `${name}: ${price}`;
  console.log(makeShortText(products[1]));
  ```
  → `오버핏 니트: 49000`
- 기본값을 매개변수 자리에서 써 보세요. 결과를 **먼저 예상하고** 쳐 보세요(상품 객체에는 `stock` 이 없어요).
  ```js
  const makeStockText = ({ name, stock = 0 }) => `${name} 재고 ${stock}개`;
  console.log(makeStockText(products[2]));
  console.log(makeStockText({ name: '테스트 상품', stock: 5 }));
  ```
  → `와이드 데님 재고 0개` / `테스트 상품 재고 5개` — 속성이 없으면 기본값 `0`, 있으면 그 값이에요. `= 0` 을 지우면 첫 줄은 `와이드 데님 재고 undefined개` 가 돼요.

---

## 6. 전개 연산자 — 펼쳐서 새로 만들기

> ⏱ [첫날 4교시~둘째 날 1교시] 강사 설명 총 9분 · 훈련생 실습 총 21분 (합계 30분)

### 개념 이해

⏱ 강사 설명 3분

Figma에서 컴포넌트를 **복제(Duplicate)** 해서 복사본의 색만 바꾸면, 원본은 그대로죠? 전개 연산자 `...`는 배열·객체의 내용물을 **펼쳐서 새 배열·객체에 쏟아 넣어요.** 그래서 **원본을 건드리지 않고** 바뀐 복사본을 만들 수 있어요.

```
 categories       = ['상의', '하의', '신발', '가방']
 [...categories, '액세서리']
   = ['상의', '하의', '신발', '가방', '액세서리']   ← 새 배열 (원본은 그대로 4개)
```

### ✍️ 따라 치기 — Step 10. 전개 연산자로 배열 복사·추가

⏱ 훈련생 실습 6분

`main.js` 맨 아래에 이어서 칩니다.

```js
const newCategories = [...categories, '액세서리'];

console.log(newCategories);
console.log(categories.length, newCategories.length);
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

```
['상의', '하의', '신발', '가방', '액세서리']
4 5
```
`push`(Step 2)는 **원본**에 추가했지만, 전개 연산자는 **새 배열**을 만들어서 원본(4개)은 그대로예요.

### ✍️ 따라 치기 — Step 11. 전개 연산자로 객체 복사·수정

⏱ 훈련생 실습 6분

`main.js` 맨 아래에 이어서 칩니다.

```js
const likedKnit = { ...products[1], liked: true };

console.log(likedKnit.name, likedKnit.liked);
console.log(products[1].name, products[1].liked);
```

### 🤔 예상해 보기

⏱ 훈련생 실습 2분

두 줄의 결과를 먼저 적어 보세요. 원본 `products[1]`의 `liked`는 바뀌었을까요?

### 🔍 결과 확인

⏱ 훈련생 실습 2분

```
오버핏 니트 true
오버핏 니트 false
```

### 한 줄씩 뜯어보기

⏱ 강사 설명 4분

| 코드 | 뜻 |
|---|---|
| `{ ...products[1] }` | 2번째 상품의 속성 6개를 새 객체에 **전부 복사** |
| `, liked: true` | 그 뒤에 같은 이름 속성을 쓰면 **뒤에 쓴 값이 이겨요**(덮어쓰기) |
| 원본 `products[1].liked` | 여전히 `false` — 복사본만 바뀜 |

### 💡 왜 원본을 안 바꾸고 복사본을 만들까?

⏱ 강사 설명 2분

React는 "**새 배열·새 객체가 들어오면 화면을 다시 그린다**"는 규칙으로 움직여요. 원본을 직접 고치면(Step 4처럼) React가 바뀐 걸 알아채지 못해요. 그래서 React에서는 `{ ...원본, 바꿀것: 새값 }` 모양을 정말 자주 씁니다.

### 🔧 바꿔보기

⏱ 훈련생 실습 3분

- 새 이름으로 만들어 보세요. `main.js` 맨 아래에 두 줄을 칩니다.
  ```js
  const saleShirt = { ...products[0], price: 29000 };
  console.log(saleShirt.price, products[0].price);
  ```
  → `29000 39000` (복사본만 세일가, 원본은 그대로)

---

## 7. 배열 메서드 — forEach, map, filter, find

> ⏱ [둘째 날 1~2교시] 강사 설명 총 17분 · 훈련생 실습 총 46분 (합계 63분)

### 개념 이해

⏱ 강사 설명 6분

배열에는 "요소 하나하나에 이 함수를 적용해 줘" 하고 **함수를 넘겨주는** 메서드들이 있어요. 넘겨주는 함수를 **콜백 함수**라고 불러요. Day 03의 화살표 함수를 여기서 정말 많이 씁니다.

| 메서드 | 하는 일 | 돌려주는 것 | 비유 |
|---|---|---|---|
| `forEach` (포 이치) | 요소마다 콜백 **실행만** | 없음(`undefined`) | 카드 하나씩 들여다보기 |
| `map` (맵) | 요소마다 콜백 결과로 **바꾼** 새 배열 | 새 배열 (**같은 개수**) | 모든 카드를 다른 모양으로 변환 |
| `filter` (필터) | 콜백이 `true`인 것만 **거른** 새 배열 | 새 배열 (**같거나 적은 개수**) | 조건에 맞는 카드만 남기기 |
| `find` (파인드) | 콜백이 `true`인 **첫 번째 하나** | 요소 하나 (없으면 `undefined`) | 조건에 맞는 카드 한 장 찾기 |

`map`, `filter`는 **원본을 바꾸지 않고 새 배열**을 돌려줘요.

### ✍️ 따라 치기 — Step 12. forEach로 하나씩 실행

⏱ 훈련생 실습 6분

`main.js` 맨 아래에 이어서 칩니다.

```js
products.forEach((product, index) => {
  console.log(`${index + 1}. ${product.name}`);
});
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

```
1. 린넨 셔츠
2. 오버핏 니트
...
8. 캔버스 토트백
```

### 한 줄씩 뜯어보기

⏱ 강사 설명 5분

| 코드 | 뜻 |
|---|---|
| `products.forEach(...)` | "products의 요소마다 괄호 안의 함수를 실행해 줘" |
| `(product, index) => { ... }` | 콜백 함수. 첫 번째 자리엔 **요소**, 두 번째 자리엔 **인덱스(0부터)** 가 들어와요 |
| `index + 1` | 0부터 세니까 1을 더해 1번부터 보이게 |
| `});` | 콜백의 `}` + forEach의 `)` + 문장 끝 `;` |

> `for...of`와 `forEach`는 하는 일이 거의 같아요. 이 수업에서는 둘 다 읽을 수 있으면 충분해요. 새 배열이 **필요하면** 다음의 `map`/`filter`를 씁니다.

### ✍️ 따라 치기 — Step 13. map으로 바꾼 새 배열 만들기

⏱ 훈련생 실습 7분

`main.js` 맨 아래에 이어서 칩니다.

```js
const productNames = products.map((product) => product.name);
console.log(productNames);

const cardTexts = products.map((product) => makeCardText(product));
console.log(cardTexts[2]);
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

```
['린넨 셔츠', '오버핏 니트', '와이드 데님', '코튼 치노 팬츠', '캔버스 스니커즈', '레더 로퍼', '미니 크로스백', '캔버스 토트백']
[하의] 와이드 데님 59,000원
```
(첫 줄은 길어서 줄여 보이거나 여러 줄로 보일 수 있어요. ▶를 눌러 펼쳐 보세요.)

### 한 줄씩 뜯어보기

⏱ 강사 설명 4분

| 코드 | 뜻 |
|---|---|
| `products.map((product) => product.name)` | 상품 객체 8개 → 이름 문자열 8개로 **바뀐** 새 배열 |
| 콜백이 **돌려준 값**이 새 배열의 요소 | 그래서 map의 콜백에는 꼭 돌려줄 값이 있어야 해요 (`{ }`를 쓰면 `return` 필수!) |
| `cardTexts[2]` | 새 배열의 2번 자리(3번째) |

### 💡 왜 map이 중요할까?

⏱ 강사 설명 2분

Day 05에서 **상품 배열 → 카드 요소 배열**로 바꿔 화면에 그릴 때, React에서 **상품 배열 → 카드 컴포넌트 목록**을 그릴 때 모두 `map`을 써요. "데이터 목록을 화면 목록으로 바꾸는 도구"라고 기억하세요.

### ✍️ 따라 치기 — Step 14. filter로 거른 새 배열 만들기

⏱ 훈련생 실습 7분

`main.js` 맨 아래에 이어서 칩니다.

```js
const tops = products.filter((product) => product.category === '상의');
console.log(tops.length);

const cheapProducts = products.filter((product) => product.price < 40000);
console.log(cheapProducts.map((product) => product.name));
```

### 🤔 예상해 보기

⏱ 훈련생 실습 2분

Step 5 데이터를 보고, 4만 원 미만 상품의 이름을 먼저 적어 보세요.

### 🔍 결과 확인

⏱ 훈련생 실습 3분

```
2
['린넨 셔츠', '미니 크로스백', '캔버스 토트백']
```
- `filter`의 콜백은 **`true`/`false`로 답하는 질문**이에요. `true`인 상품만 새 배열에 남아요.
- `cheapProducts`도 배열이니 바로 `.map(...)`을 이어서 이름만 뽑았어요.

이어서 **검색**도 해 봐요. 이름에 '캔버스'가 **들어 있는** 상품만 고릅니다. `main.js` 맨 아래에 이어서 칩니다.

```js
const searchResult = products.filter((product) => product.name.includes('캔버스'));
console.log(searchResult.map((product) => product.name));
```

결과: `['캔버스 스니커즈', '캔버스 토트백']`

| 코드 | 뜻 |
|---|---|
| `product.name.includes('캔버스')` | 문자열 메서드. 이름 안에 '캔버스'라는 글자가 **들어 있으면** `true` |

> 💡 Day 08 앱의 **카테고리 버튼**(`category === '상의'`)과 **검색창**(`name.includes(검색어)`)이 바로 이 두 `filter`예요.

### 🔧 바꿔보기

⏱ 훈련생 실습 4분

- Step 14의 `'상의'`를 `'가방'`으로 고치면 `tops.length`는? → `2`. (이름이 `tops`인데 가방이 들어 있으니 어색하죠? 이름 짓기도 중요해요.) 확인했으면 돌려 두세요.
- Step 14의 `product.price < 40000`을 `product.price >= 59000`으로 고치면? → `['와이드 데님', '캔버스 스니커즈', '레더 로퍼']`. 확인했으면 돌려 두세요.

### ✍️ 따라 치기 — Step 15. find로 하나 찾기

⏱ 훈련생 실습 7분

`main.js` 맨 아래에 이어서 칩니다.

```js
const found = products.find((product) => product.id === 3);
console.log(found.name);

const notFound = products.find((product) => product.id === 99);
console.log(notFound);
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

```
와이드 데님
undefined
```
- `find`는 배열이 아니라 **상품 객체 하나**를 돌려줘요. 그래서 바로 `.name`을 쓸 수 있어요.
- 조건에 맞는 게 없으면 `undefined`예요.

### 💥 일부러 틀려 보기

⏱ 훈련생 실습 4분

`main.js` 맨 아래에 이 한 줄을 쳐 보세요.

```js
console.log(notFound.name);
```

```
Uncaught TypeError: Cannot read properties of undefined (reading 'name')
```
"`undefined`에서는 `name`을 읽을 수 없어요" — `notFound`가 `undefined`(못 찾음)인데 `.name`을 꺼내려 했어요. **실행 중 오류**라 그 위의 출력은 정상으로 나와요.
앞으로 Day 05~08, React에서 **가장 자주 만날 오류**예요. 이 메시지가 보이면 "점(`.`) 앞의 값이 `undefined`구나 → 왜 비었지?" 를 먼저 찾으세요.
확인했으면 이 줄은 **지워 주세요.**

---

## 8. 모아서 쓰기 — 좋아요 토글

> ⏱ [둘째 날 2교시] 강사 설명 총 10분 · 훈련생 실습 총 14분 (합계 24분)

### 개념 이해

⏱ 강사 설명 2분

상품 카드의 하트(♡)를 누르면 그 상품만 `liked`가 `true` ↔ `false`로 바뀌어야 해요. 원본은 그대로 두고, **바뀐 새 배열**을 만들어 봅시다. 오늘 배운 `map` + 전개 연산자 + Day 02의 `if`와 `!`를 모두 씁니다.

```
 products         →  map (5번만 { ...product, liked: !product.liked })  →  toggledProducts
 [1][2][3][4][5][6][7][8]                                                  [1][2][3][4][5★][6][7][8]
```

### ✍️ 따라 치기 — Step 16. 모아서 쓰기 — 좋아요 토글

⏱ 훈련생 실습 9분

`main.js` 맨 아래에 이어서 칩니다.

```js
const toggledProducts = products.map((product) => {
  if (product.id === 5) {
    return { ...product, liked: !product.liked };
  }
  return product;
});
```

이어서 두 줄을 칩니다.

```js
console.log(toggledProducts[4].name, toggledProducts[4].liked);
console.log(products[4].name, products[4].liked);
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

```
캔버스 스니커즈 true
캔버스 스니커즈 false
```

### 한 줄씩 뜯어보기

⏱ 강사 설명 5분

| 코드 | 뜻 |
|---|---|
| `products.map((product) => { ... })` | 상품마다 콜백 실행. 콜백이 돌려준 값으로 새 배열 |
| `if (product.id === 5)` | 5번 상품일 때만 |
| `{ ...product, liked: !product.liked }` | 복사하고 `liked`만 **뒤집은** 새 객체 (`!false` → `true`) |
| `return product;` | 나머지 상품은 그대로 돌려줌 (이 줄이 없으면 그 자리가 `undefined`!) |

### 💡 짧게 쓰는 모양도 알아 두기

⏱ 강사 설명 3분

React 코드에서는 같은 내용을 삼항 연산자로 이렇게 자주 써요. (읽기만 하세요.)
```js
products.map((product) =>
  product.id === 5 ? { ...product, liked: !product.liked } : product
);
```
화살표 함수에서 **객체를 바로 돌려줄 때**는 `=> ({ ... })` 처럼 **괄호로 감싸야** 해요. 괄호 없이 `=> { ... }` 라고 쓰면 JS가 그 중괄호를 "함수 블록"으로 읽어서, `undefined`가 나오거나 문법 오류(SyntaxError)가 나요. 예를 들어 "모든 상품의 좋아요를 끄기"는 이렇게 써요. (읽기만 하세요.)
```js
products.map((product) => ({ ...product, liked: false }));
```

### 🔧 바꿔보기

⏱ 훈련생 실습 3분

- Step 16의 `product.id === 5` 를 `product.id === 1` 로 고치고, 아래 두 `console.log`의 `[4]`를 `[0]`으로 고쳐 보세요. → `린넨 셔츠 true` / `린넨 셔츠 false`. 확인했으면 모두 돌려 두세요.

---

## 실습 과제

> ⏱ [둘째 날 2~4교시] 훈련생 실습 95분

### 기본 과제 — 상품 데이터 가공하기

⏱ 훈련생 실습 60분

> 🔴 **AI 없이** 해요 · 막히면 🟡 "정답 말고 **힌트만** 줘"

강의 자료의 `day04-arrays-objects/exercises/` 폴더를 VS Code로 열고(**File → Open Folder…**) `exercise.js`의 **TODO** 를 순서대로 채우세요. `index.html`을 Live Server로 열고 콘솔로 확인합니다.
`// TODO` 로 시작하는 줄은 주석이에요. 지우지 말고, **그 아래 빈 줄에** 코드를 치세요. 파일 맨 위의 `products` 데이터는 미리 넣어 두었으니 그대로 쓰세요.

할 일 요약:
1. `formatPrice`를 화살표 함수로 만들기
2. `for...of` + 구조 분해로 `린넨 셔츠 (상의) 39,000원` 모양 8줄 출력하기
3. `filter`로 신발만 골라 개수 출력하기
4. `map`으로 이름만 모은 배열 출력하기
5. `find`로 id 7 상품 찾아 이름 출력하기
6. `filter` + `map`으로 5만 원 이상 상품 이름 배열 만들기
7. 전개 연산자로 `liked`만 바꾼 복사본 만들고 원본과 비교하기

### 도전 과제 — 상품 카드 앱의 "두뇌" 미리 만들기

⏱ 훈련생 실습 15분

> 🟢 **AI 써도 돼요** — 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 해요

`exercises/challenge.js`에 직접 설계해 보세요. (힌트만 있어요!)
- 먼저 `exercises/index.html`을 열어 `<!-- <script src="challenge.js"></script> -->` 줄에서 **`<!--` 와 `-->` 를 지워야** challenge.js가 실행돼요.
- 두 파일은 한 페이지에서 함께 실행돼요. 기본 과제의 `products`, `formatPrice`를 **그대로 쓸 수 있어요.** 대신 기본 과제에서 만든 이름(`products`, `formatPrice`, `shoes`, `productNames`, `foundProduct`, `expensiveNames`, `likedProduct` 등)은 다시 만들지 마세요. 다시 만들면 `Identifier 'products' has already been declared` 같은 오류가 나요.
- 카테고리로 거르는 `getProductsByCategory` ('전체'면 모두)
- 이름 검색 `searchProducts` (힌트: `includes`)
- 원본을 바꾸지 않고 `liked`를 뒤집은 새 배열을 돌려주는 `toggleLike` (힌트: Step 16)
- 1번, 8번에 좋아요를 누른 뒤 좋아요 상품 합계 출력 → `좋아요 상품 합계: 68,000원`

정답은 `solutions/` 폴더에 있어요. **먼저 스스로 끝까지 해 본 다음** 비교하세요.

### 🤖 AI 실무 — 테스트 데이터 만들기 (모양 지정)

⏱ 훈련생 실습 20분

> 🟢 **AI 써요** — 이 회차의 🔴 과제(따라 치기·기본 과제)를 **AI 없이** 끝낸 뒤에 해요. 일하는 순서는 [AI 실무 7단계](../../docs/AI-실무-설계.md#ai-실무-7단계) 그대로예요. [로드맵](../../docs/AI-실무-설계.md#2-여섯-단계-로드맵)에서는 **2단계 · AI와 짝 디버깅** 이에요.

| 도구 | AI 역할 | 오늘 익히는 실무 기술 |
|---|---|---|
| Claude · ChatGPT · Gemini 중 하나 (무료 플랜 가능) | 데이터 생성기 | **스키마를 주고** 데이터 만들기 + 코드로 검증 |

1. **맥락 주기**: 강의 자료 `docs/shared/products-js.json` 의 상품 하나를 예시로 줘요.
2. **요청(사양)**: 아래를 붙여 넣고 `[ ]` 를 내 내용으로 채워요.

```text
이 예시와 똑같은 키·자료형으로 상품 10개를 JSON 배열로 만들어 줘. 가격은 1000~90000 정수, category는 [목록] 중 하나만.
[예시 1개]
```

3. **검증**: 받은 JSON을 `JSON.parse` 로 읽고, 반복문으로 **키·자료형·범위를 직접 검사**하는 코드를 써서 확인해요.
4. **기록**: AI 사용 기록 3칸(맡긴 것 / 내가 고친 것 / 한 줄씩 설명할 수 있나?)을 채워요.

---

## 자주 나는 오류

> ⏱ [둘째 날 4교시] 강사 설명 8분

| 증상 (콘솔 메시지) | 원인 | 해결 |
|---|---|---|
| `Uncaught TypeError: Cannot read properties of undefined (reading 'name')` (오류 줄 **아래만** 멈춤) | ① `find`가 못 찾아 `undefined` ② 없는 번호(`products[8]`)로 꺼낸 뒤 `.name` | 점 앞의 값을 `console.log`로 찍어 `undefined`인지 확인 |
| 값이 `undefined`로 나옴 (오류 없음) | 속성 이름 오타(`product.prcie`), 없는 번호(`categories[4]`) | 키 이름·번호 확인. 마지막 번호는 `length - 1` |
| `map` 결과 배열에 `undefined`가 들어 있음 | 콜백에 `{ }`를 쓰고 `return`을 빠뜨림 / `if` 밖의 `return product;` 빠뜨림 | 모든 경우에 돌려줄 값 쓰기 |
| `Uncaught TypeError: products.mapp is not a function` | 메서드 이름 오타 (`mapp`, `filtter`, `forEach`의 대소문자 등) | 철자·대소문자 확인 (`forEach`의 E는 대문자) |
| `Uncaught SyntaxError: Unexpected identifier 'name'` / `Unexpected string` / `Unexpected token '{'` (**다른 출력도 전부 사라짐**) | 객체 속성 사이나 배열 요소 사이의 **쉼표를 빠뜨림** (빠진 쉼표 뒤가 이름이면 identifier, 문자열이면 string, 객체면 `'{'`) | 오류 메시지가 가리키는 줄과 그 **바로 윗줄 끝**을 보고 쉼표 넣기 |
| `Uncaught SyntaxError: missing ) after argument list` / `Unexpected token ')'` (**다른 출력도 전부 사라짐**) | 괄호 짝이 안 맞음. 예: `forEach(... => { ... });` 의 끝 `});` 를 `};` 로 씀 | 쉼표·괄호 짝 확인. 오류 메시지의 줄 번호로 이동 |
| 원본까지 바뀌어 버림 | `product.liked = true` 처럼 원본 객체를 직접 고침 | `{ ...product, liked: true }` 로 복사본 만들기 |
| `filter` 결과가 빈 배열 `[]` | 비교 값 오타(`'상의 '`처럼 띄어쓰기, `'상위'`처럼 글자 틀림) | 데이터의 글자와 똑같이 쓰기 |
| `filter` 결과에 **전부** 남고, 원본 상품의 `category`까지 바뀜 | `product.category = '상의'` 처럼 `=` 한 개를 씀 → 비교가 아니라 "값 넣기"가 되어 모든 상품의 category를 바꿔 버림 | 비교는 `===` |

## 오늘의 체크리스트

> ⏱ [둘째 날 4교시] 훈련생 실습 5분

- [ ] `products[0].name` 이 무엇을 꺼내는지 설명할 수 있다
- [ ] `for...of`로 상품을 하나씩 출력할 수 있다
- [ ] `const { name, price } = product;` 와 `const [a, b] = list;` 를 읽을 수 있다
- [ ] `{ ...product, liked: true }` 가 원본을 바꾸지 않는 이유를 말할 수 있다
- [ ] `map`(바꾸기), `filter`(거르기), `find`(하나 찾기)가 각각 무엇을 돌려주는지 말할 수 있다

## 다음 시간 예고

> ⏱ [둘째 날 4교시] 강사 설명 3분

오늘 배운 배열·객체·`map`/`filter`/`find`는 Day 08 상품 앱과 React까지 계속 쓰는 핵심이에요.
다음 시간(JS 복습 ①)에는 Day 01~04를 **손으로 풀어 보며** 다시 다져요. 특히 **배열·객체를 집중해서** 연습하고, 작은 **장바구니 영수증**도 만들어 봐요.
(복습 회차를 건너뛰는 반은 바로 Day 05 **DOM**으로 가서, 오늘 만든 `products` 배열을 `map`으로 **상품 카드 목록**으로 바꿔 화면에 그려 봐요.)
