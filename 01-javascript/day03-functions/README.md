# Day 03. 함수 — 자주 쓰는 코드에 이름 붙이기

> 📅 과정 32일차 · [109일 목차](../../README.md)

> 🤖 **AI 사용**: 🔴 따라 치기·실습 과제는 **AI 없이** · 🟡 막히면 "정답 코드 말고 **힌트만** 줘"로 묻기 · 🟢 도전 과제는 AI를 써도 돼요. 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 내 것이에요 ([왜?](../../00-web/w01-start/README.md#ai를-쓰는-규칙))

> Figma에서 버튼을 **컴포넌트**로 만들어 두면, 필요할 때마다 인스턴스로 꺼내 쓰고 텍스트만 바꿔 넣죠?
> **함수**가 바로 코드의 컴포넌트예요. 한 번 만들어 두고, 값만 바꿔 넣어 몇 번이든 불러 씁니다.

> ✍️ **오늘의 약속**: 코드는 복사하지 말고 **직접 쳐 보세요.** 오타가 나고 그걸 고치는 과정이 공부입니다.
> 막히면 `examples/` 폴더의 완성본과 **한 줄씩** 비교해 보세요.

## 오늘의 목표
- [ ] 매개변수와 `return`이 있는 함수를 만들고 불러서 결과를 받을 수 있다.
- [ ] 같은 함수를 함수 선언식과 화살표 함수 두 가지로 쓸 수 있다.
- [ ] 백틱(`` ` ``)과 `${}`로 문장을 만들고, `39000`을 `'39,000원'`으로 바꾸는 함수를 만들 수 있다.

## 오늘 쓰는 말 (용어 사전)
| 용어 | 쉬운 뜻 |
|---|---|
| 함수 (Function, 펑션) | 코드 묶음에 이름을 붙여 둔 것. 이름을 부르면 묶음 전체가 실행된다 |
| 함수 선언식 | `function 이름() { }` 모양으로 함수를 만드는 방법 |
| 호출 (Call, 부르기) | 함수 이름 뒤에 `()`를 붙여 실행시키는 것. `sayHello()` |
| 매개변수 (Parameter, 파라미터) | 함수가 받을 값의 **자리 이름**. Figma 컴포넌트의 "속성(Property)" 같은 것 |
| 인수 (Argument, 아규먼트) | 함수를 부를 때 그 자리에 **실제로 넣는 값**. `greet('민지')`의 `'민지'` |
| 반환 / 반환값 (Return, 리턴) | 함수가 일을 끝내고 **돌려주는 결과**. `return` 키워드로 돌려준다 |
| 템플릿 리터럴 (Template literal) | 백틱 `` ` `` 으로 감싼 문자열. 안에 `${ }`로 값을 끼워 넣을 수 있다 |
| 백틱 (Backtick) `` ` `` | 키보드 숫자 1 왼쪽 키(물결 `~` 아래)의 기울어진 따옴표. 작은따옴표 `'`와 다르다 |
| 화살표 함수 (Arrow function) | `=>` 기호로 짧게 쓰는 함수. `(a) => a * 2` |
| 스코프 (Scope) | 변수 이름이 **통하는 범위**. 중괄호 `{ }` 안에서 만든 이름은 그 안에서만 통한다 |
| 메서드 (Method) | 값 뒤에 점(`.`)을 찍고 부르는 함수. `console.log`의 `.log`, `price.toLocaleString()` |

---

## 준비하기

1. 바탕화면(또는 수업 폴더)에 `js-day03` 폴더를 새로 만듭니다.
2. VS Code 메뉴 **File → Open Folder…** 로 `js-day03` 폴더를 엽니다.
3. 왼쪽 탐색기에서 **새 파일** 아이콘을 눌러 `index.html`, `main.js` 두 파일을 만듭니다.

```
js-day03/
├─ index.html
└─ main.js
```

4. `index.html`에 아래를 칩니다. (Day 02와 같아요. 제목만 `Day 03`)

```html
<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <title>JS Day 03</title>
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

## 1. 함수 만들고 부르기

### 개념 이해
함수는 **두 단계**로 씁니다.

| 단계 | Figma로 비유 | 코드 |
|---|---|---|
| ① 만들기 (선언) | 메인 컴포넌트 만들기 | `function sayHello() { ... }` |
| ② 부르기 (호출) | 인스턴스 꺼내 쓰기 | `sayHello();` |

만들기만 하면 **아무 일도 안 일어나요.** 메인 컴포넌트만 있고 화면에 인스턴스를 안 놓은 것과 같아요.

### ✍️ 따라 치기 — Step 1. 함수 만들고 부르기
`main.js`에 칩니다.

```js
function sayHello() {
  console.log('안녕하세요!');
}

sayHello();
sayHello();
```

### 🔍 결과 확인
```
안녕하세요!
안녕하세요!
```
`console.log`는 한 번 썼지만, **두 번 불렀으니** 두 번 나와요.

### 한 줄씩 뜯어보기
| 코드 | 뜻 |
|---|---|
| `function` | "함수를 만들게요" 키워드 |
| `sayHello` | 함수 이름. 변수처럼 카멜 표기법, 보통 **동사로 시작** (say, get, make, calc…) |
| `()` | 받을 값(매개변수)을 적는 곳. 지금은 비어 있음 |
| `{ ... }` | 부를 때마다 실행할 코드 블록 |
| `sayHello();` | 함수 **부르기**. 괄호 `()` 가 있어야 실행돼요 |

### 🔧 바꿔보기
- Step 1의 `sayHello();` 아래에 `sayHello();`를 한 줄 더 쳐서 세 번 불러 보세요. → `안녕하세요!` 3줄.
- 새 이름으로 함수를 하나 만들어 보세요. `main.js` 맨 아래에 칩니다.
  ```js
  function sayBye() {
    console.log('또 오세요!');
  }
  sayBye();
  ```
  → `또 오세요!`. 마지막 줄 `sayBye();` 를 지우고 저장하면 출력이 사라져요. **만들기만 하고 부르지 않으면** 아무 일도 안 일어나요. 확인했으면 `sayBye();` 를 다시 넣어 두세요.

---

## 2. 매개변수 — 값을 넣어 주기

### 개념 이해
버튼 컴포넌트의 "Label" 속성에 '확인', '취소'를 넣으면 같은 버튼에 다른 글자가 나오죠? 함수도 **자리(매개변수)** 를 만들어 두면, 부를 때마다 다른 값(인수)을 넣을 수 있어요.

```
 function greet(name) { ... }      ← name: 값이 들어올 자리 (매개변수)
 greet('민지');                     ← '민지': 실제로 넣는 값 (인수)
          └──────▶ 함수 안에서 name = '민지' 가 됨
```

### ✍️ 따라 치기 — Step 2. 매개변수로 값 넘기기
`main.js` 맨 아래에 이어서 칩니다.

```js
function greet(name) {
  console.log('안녕하세요, ' + name + '님!');
}

greet('민지');
greet('지수');
```

### 🔍 결과 확인
```
안녕하세요, 민지님!
안녕하세요, 지수님!
```

### 🤔 예상해 보기
`main.js` 맨 아래에 `greet();` 처럼 **값을 안 넣고** 부르는 줄을 쳐 보세요. 저장하기 전에, 무엇이 나올지 먼저 적어 보세요.

<details>
<summary>정답 보기</summary>

`안녕하세요, undefined님!` — 자리는 있는데 값이 안 들어와서 `name`이 `undefined`(Day 01: 아직 아무것도 안 넣은 상태)가 됐어요. 오류는 아니지만 이상한 문장이 나오니, 함수가 받는 값은 꼭 넣어 주세요.
확인했으면 `greet();` 줄은 **지워 주세요.**
</details>

### 🔧 바꿔보기
- Step 2의 `greet('지수');` 아래에 `greet('하늘');` 을 한 줄 더 쳐 보세요. → `안녕하세요, 하늘님!` (함수는 그대로인데 넣는 값만 바꿨어요.)

---

## 3. return — 결과를 돌려받기

### 개념 이해
지금까지의 함수는 콘솔에 **출력만** 했어요. 하지만 "합계를 계산해서 **그 값을 다른 데 쓰고 싶다**"면 함수가 결과를 **돌려줘야(return)** 해요.

```
  calcTotal(39000, 3)
        │  price = 39000, quantity = 3
        ▼
  return price * quantity   →  117000 이 "함수를 부른 자리"로 돌아옴
        │
  const total = 117000;
```

### ✍️ 따라 치기 — Step 3. return으로 결과 돌려받기
`main.js` 맨 아래에 이어서 칩니다.

```js
function calcTotal(price, quantity) {
  return price * quantity;
}

const total = calcTotal(39000, 3);
console.log('합계:', total);
console.log('다른 합계:', calcTotal(59000, 2));
```

### 🔍 결과 확인
```
합계: 117000
다른 합계: 118000
```

### 한 줄씩 뜯어보기
| 코드 | 뜻 |
|---|---|
| `(price, quantity)` | 매개변수 2개. **쉼표**로 구분하고, 넣는 값도 **같은 순서**로 들어와요 |
| `return price * quantity;` | 계산 결과를 돌려줌. `return`을 만나면 함수는 **거기서 끝나요** |
| `const total = calcTotal(39000, 3);` | 돌려받은 117000을 `total` 상자에 넣기 |
| `console.log('다른 합계:', calcTotal(59000, 2))` | 돌려받은 값을 상자에 넣지 않고 바로 써도 돼요 |

### ✍️ 따라 치기 — Step 4. return이 없으면?
`main.js` 맨 아래에 이어서 칩니다.

```js
function calcTotalNoReturn(price, quantity) {
  price * quantity;
}

console.log(calcTotalNoReturn(39000, 3));
```

### 🤔 예상해 보기
저장하기 전에, 117000이 나올지 먼저 생각해 보세요.

### 🔍 결과 확인
`undefined` — 함수 안에서 계산은 했지만 **돌려주지 않았으니** 받은 게 없어요. "함수 결과가 `undefined`로 나온다"면 가장 먼저 **`return`을 빠뜨렸는지** 확인하세요.

### 💡 왜 이렇게 쓸까? — 출력 vs 돌려주기
| `console.log`만 하는 함수 | `return` 하는 함수 |
|---|---|
| 개발자가 콘솔에서 **보기만** 할 수 있음 | 결과를 변수에 넣고, 다른 계산에 쓰고, **화면에 그릴 수 있음** |

Day 05부터 화면에 글자를 넣을 때는 함수가 **돌려준 값**을 씁니다. 그래서 계산하는 함수는 `return`으로 만드는 습관을 들여요.

### 🔧 바꿔보기
- Step 3의 `calcTotal(39000, 3)` 에서 **3을 1로** 고치면? → `합계: 39000`. 확인했으면 3으로 돌려 두세요.
- 새 이름으로 빼기 함수를 만들어 보세요. `main.js` 맨 아래에 칩니다.
  ```js
  function calcChange(paid, price) {
    return paid - price;
  }
  console.log(calcChange(50000, 39000));
  ```
  → `11000` (거스름돈)

---

## 4. 템플릿 리터럴 — 백틱으로 문장 만들기

### 개념 이해
Day 01부터 `'안녕하세요, ' + name + '님!'` 처럼 `+`로 이어 붙였죠? 따옴표와 `+`, 띄어쓰기가 뒤섞여 실수하기 쉬워요.
**백틱(`` ` ``)** 으로 감싸면 문장을 그대로 쓰고, 값이 들어갈 자리만 **`${ }`** 로 표시하면 돼요. Figma 텍스트에 변수를 연결하는 것과 비슷해요.

| `+`로 이어 붙이기 | 템플릿 리터럴 |
|---|---|
| `'안녕하세요, ' + name + '님!'` | `` `안녕하세요, ${name}님!` `` |

> ⌨️ 백틱 `` ` `` 은 키보드 **숫자 1 왼쪽** 키예요(물결 `~`과 같은 키). 작은따옴표 `'`(Enter 왼쪽)와 다릅니다. 다른 글자가 입력되면 **한/영 키**로 영문 상태로 바꾼 뒤 눌러 보세요.

### ✍️ 따라 치기 — Step 5. 백틱으로 문장 만들기
`main.js` 맨 아래에 이어서 칩니다.

```js
const userName = '민지';
const itemCount = 3;

console.log(`안녕하세요, ${userName}님!`);
console.log(`장바구니에 ${itemCount}개가 담겼어요.`);
```

### 🔍 결과 확인
```
안녕하세요, 민지님!
장바구니에 3개가 담겼어요.
```

### 한 줄씩 뜯어보기
| 코드 | 뜻 |
|---|---|
| `` ` ... ` `` | 문자열의 시작과 끝. 작은따옴표 대신 백틱 |
| `${userName}` | "여기에 `userName` 상자의 값을 넣어 줘" — `$` + 중괄호 |
| `${itemCount}` | 숫자도 문장 안에서는 글자로 바뀌어 들어가요 |

### ✍️ 따라 치기 — Step 6. ${} 안에 계산식 넣기
`${ }` 안에는 변수뿐 아니라 **값이 나오는 식**이면 무엇이든 넣을 수 있어요. `main.js` 맨 아래에 이어서 칩니다.

```js
console.log(`합계는 ${total}원이에요.`);
console.log(`2개 사면 ${calcTotal(39000, 2)}원`);
console.log(`무료 배송인가요? ${total >= 50000 ? '네' : '아니요'}`);
```

### 🤔 예상해 보기
세 줄의 결과를 먼저 적어 보세요. (`total`은 Step 3에서 만든 117000이에요.)

### 🔍 결과 확인
```
합계는 117000원이에요.
2개 사면 78000원
무료 배송인가요? 네
```
- 두 번째: 함수를 부르면 **돌려받은 값**이 그 자리에 들어가요.
- 세 번째: Day 02의 **삼항 연산자**가 문장 안에서 '네'/'아니요'를 골라 줬어요.

### 💥 일부러 틀려 보기
Step 5의 `` `안녕하세요, ${userName}님!` `` 에서 **백틱 두 개를 작은따옴표 `'` 로** 바꾸고 저장해 보세요.
```
안녕하세요, ${userName}님!
```
오류는 안 나지만 `${userName}`이 **글자 그대로** 나와요. 값 끼워 넣기는 **백틱에서만** 됩니다. 확인했으면 백틱으로 돌려 두세요.

### 🔧 바꿔보기
- Step 5의 `const itemCount = 3;` 에서 3을 **5로** 고치면? → `장바구니에 5개가 담겼어요.` 확인했으면 돌려 두세요.
- 새 이름으로 만들어 보세요. `main.js` 맨 아래에 두 줄을 칩니다.
  ```js
  const myIntro = `저는 ${userName}이고, ${2 + 1}년 차 디자이너예요.`;
  console.log(myIntro);
  ```
  → `저는 민지이고, 3년 차 디자이너예요.`

---

## 5. 화살표 함수 — 더 짧은 함수

### 개념 이해
함수를 만드는 방법이 하나 더 있어요. `function` 대신 **화살표 `=>`** 를 쓰고, 함수를 **변수(`const`)에 넣는** 모양이에요.

| 함수 선언식 | 화살표 함수 |
|---|---|
| `function calcTotal(price, quantity) {`<br>`  return price * quantity;`<br>`}` | `const calcTotalArrow = (price, quantity) => {`<br>`  return price * quantity;`<br>`};` |

하는 일은 같아요. React 코드에서는 화살표 함수를 아주 많이 쓰니, **둘 다 읽을 수 있어야** 해요.

### ✍️ 따라 치기 — Step 7. 화살표 함수로 바꿔 쓰기
`main.js` 맨 아래에 이어서 칩니다. (`calcTotal`이라는 이름은 Step 3에서 썼으니 **`calcTotalArrow`** 라는 새 이름을 써요.)

```js
const calcTotalArrow = (price, quantity) => {
  return price * quantity;
};

console.log(calcTotalArrow(39000, 3));
```

### 🔍 결과 확인
`117000` — Step 3의 `calcTotal`과 같은 결과예요.

### 한 줄씩 뜯어보기
| 코드 | 뜻 |
|---|---|
| `const calcTotalArrow =` | 함수를 `calcTotalArrow`라는 상자에 넣기 |
| `(price, quantity)` | 매개변수 (함수 선언식과 같아요) |
| `=>` | "화살표". `=` 와 `>` 를 붙여 쳐요. "이 값들을 받아서 → 이걸 해라" |
| `};` | 변수에 넣는 문장이라 끝에 `;` 를 붙여요 |

### ✍️ 따라 치기 — Step 8. 한 줄이면 더 짧게
함수 내용이 `return` 한 줄뿐이면 **`{ }` 와 `return`을 함께 생략**할 수 있어요. `=>` 오른쪽 값이 그대로 돌려줄 값이 됩니다. `main.js` 맨 아래에 이어서 칩니다.

```js
const double = (number) => number * 2;
const makeLabel = (name, price) => `${name} - ${price}원`;

console.log(double(5));
console.log(makeLabel('린넨 셔츠', 39000));
```

### 🔍 결과 확인
```
10
린넨 셔츠 - 39000원
```

### 💡 짧은 화살표 함수에서 자주 하는 실수
**중괄호만 쓰고 `return`을 빼면** `undefined`가 나와요. (Step 4와 같은 이유!) 새 이름 `doubleWrong`으로 `main.js` 맨 아래에 쳐서 확인해 보세요.
```js
const doubleWrong = (number) => { number * 2 };
console.log(doubleWrong(5));
```
→ `undefined`. 확인했으면 두 줄을 지워 두세요.
- 중괄호 `{ }` 를 쓰면 → `return`을 **꼭** 써야 해요.
- 중괄호를 안 쓰면 → `return` 없이 자동으로 돌려줘요.

### 💡 함수 선언식과 화살표 함수의 차이 하나
- 함수 선언식(`function sayHello`)은 파일 **위쪽에서 먼저 불러도** 동작해요.
- 화살표 함수(`const ... =>`)는 **만든 줄보다 아래에서만** 부를 수 있어요. 위에서 부르면 `Uncaught ReferenceError: Cannot access 'double' before initialization`(아직 준비가 안 됐어요) 오류가 나요.
- 헷갈리지 않게 **함수는 먼저 만들고, 그 아래에서 부른다**고 기억하세요.

### 🔧 바꿔보기
- 새 이름으로 화살표 함수를 만들어 보세요. `main.js` 맨 아래에 칩니다.
  ```js
  const triple = (number) => number * 3;
  console.log(triple(4));
  ```
  → `12`
- Step 1의 `sayHello`를 화살표 함수로 바꾸면 어떻게 될지 **새 이름**으로 써 보세요. `main.js` 맨 아래에 칩니다.
  ```js
  const sayHi = () => console.log('안녕!');
  sayHi();
  ```
  → `안녕!` (매개변수가 없으면 괄호만 `()`)

---

## 6. 스코프 — 변수 이름이 통하는 범위

### 개념 이해
Figma에서 **프레임 안의 레이어는 그 프레임 안에서만** 보이죠? 변수도 같아요.
- 함수 **밖**(파일 맨 바깥)에서 만든 변수 → 함수 **안에서도** 쓸 수 있어요.
- 함수 **안**(`{ }` 안)에서 만든 변수 → 그 **안에서만** 쓸 수 있어요. 밖에서는 "그런 이름 없어요".

```
 main.js ─────────────────────────────────┐
 │ const shopName = 'MY SHOP';            │  ← 어디서든 보임
 │                                         │
 │ function printWelcome() { ───────┐     │
 │   const message = ...;           │     │  ← message는 이 안에서만 보임
 │ } ───────────────────────────────┘     │
 └─────────────────────────────────────────┘
```

### ✍️ 따라 치기 — Step 9. 밖의 변수, 안의 변수
`main.js` 맨 아래에 이어서 칩니다.

```js
const shopName = 'MY SHOP';

function printWelcome() {
  const message = `${shopName}에 오신 것을 환영해요!`;
  console.log(message);
}

printWelcome();
```

### 🔍 결과 확인
`MY SHOP에 오신 것을 환영해요!` — 함수 안에서 밖의 `shopName`을 잘 가져다 썼어요.

### 💥 일부러 틀려 보기
`main.js` 맨 아래에 이 한 줄을 쳐 보세요.

```js
console.log(message);
```

```
Uncaught ReferenceError: message is not defined
```
`message`는 `printWelcome` 함수 **안에서** 만든 이름이라, 함수 밖에서는 "정의되지 않았어요(not defined)". 이건 **실행 중 오류**라서 그 위의 출력은 모두 정상으로 나와요.
확인했으면 이 줄은 **지워 주세요.**

### 💡 왜 이렇게 나눌까?
함수마다 안에서 쓰는 이름이 **서로 부딪히지 않아요.** 여러 함수가 각자 `message`, `total` 같은 이름을 써도 괜찮아요. Day 02에서 `for (let i ...)` 를 여러 번 써도 오류가 안 났던 것도 같은 이유예요. (`i`는 그 `for`의 `{ }` 안에서만 통하는 이름)

### 🔧 바꿔보기
- Step 9의 `const shopName = 'MY SHOP';` 에서 `'MY SHOP'`을 `'디자인 상점'`으로 고치고 저장해 보세요. → `디자인 상점에 오신 것을 환영해요!` 함수 안은 고치지 않았는데, 밖의 값을 가져다 쓰니 결과가 바뀌었어요. 확인했으면 `'MY SHOP'`으로 돌려 두세요.

---

## 7. 실전 — 쇼핑몰 가격 함수

### ✍️ 따라 치기 — Step 10. 가격 포맷 함수
상품 카드에는 `39000`이 아니라 `39,000원`이라고 보여야 하죠. 숫자에는 천 단위 쉼표를 넣어 주는 **`toLocaleString`(투 로케일 스트링)** 메서드가 있어요. `main.js` 맨 아래에 이어서 칩니다.

```js
const formatPrice = (price) => `${price.toLocaleString('ko-KR')}원`;

console.log(formatPrice(39000));
console.log(formatPrice(1250000));
console.log(formatPrice(total));
```

### 🔍 결과 확인
```
39,000원
1,250,000원
117,000원
```

### 한 줄씩 뜯어보기
| 코드 | 뜻 |
|---|---|
| `price.toLocaleString('ko-KR')` | `price` 숫자를 **한국(ko-KR) 방식으로 쓴 문자열**로 바꿔 줌 → `'39,000'` |
| `'ko-KR'` | 언어-지역 이름표. ko = 한국어, KR = 대한민국 |
| `` `${...}원` `` | 쉼표 넣은 숫자 뒤에 '원'을 붙여 돌려줌 |

> ⚠️ `39000.toLocaleString('ko-KR')` 처럼 **숫자 바로 뒤에 점을 찍으면** `SyntaxError: Invalid or unexpected token` 이 나요. 숫자 뒤의 점을 소수점으로 읽기 때문이에요. 함수처럼 **변수(매개변수)에 담긴 숫자**에 쓰면 괜찮아요.

### 💡 왜 이렇게 쓸까?
상품이 100개여도 가격 모양을 바꾸고 싶으면(예: '원' → ' KRW') **이 함수 한 줄만** 고치면 돼요. Figma에서 텍스트 스타일 하나를 고치면 모든 곳이 바뀌는 것과 같아요. 이 `formatPrice`는 Day 04~08 상품 카드 앱에서 계속 씁니다.

### ✍️ 따라 치기 — Step 11. 함수끼리 함께 쓰기
`main.js` 맨 아래에 이어서 칩니다.

```js
const getSalePrice = (price, rate) => price - price * rate;

const salePrice = getSalePrice(49000, 0.2);
console.log(`오버핏 니트 할인가: ${formatPrice(salePrice)}`);
```

### 🔍 결과 확인
`오버핏 니트 할인가: 39,200원`

`getSalePrice`가 39200을 돌려주고 → 그 값이 `formatPrice`에 들어가 `'39,200원'`이 되고 → 문장 안 `${ }` 자리에 들어갔어요. **작은 함수를 레고처럼 조립**한 거예요.

### 🔧 바꿔보기
- Step 11의 `getSalePrice(49000, 0.2)` 에서 **0.2를 0.5로** 고치면? → `오버핏 니트 할인가: 24,500원`. 확인했으면 0.2로 돌려 두세요.
- `main.js` 맨 아래에 이 한 줄을 쳐 보세요: `console.log(formatPrice(calcTotal(59000, 3)));` → `177,000원` (함수가 돌려준 값을 또 다른 함수에 바로 넣기)

---

## 실습 과제

### 기본 과제 — 쇼핑몰 계산 함수 만들기
> 🔴 **AI 없이** 해요 · 막히면 🟡 "정답 말고 **힌트만** 줘"

강의 자료의 `day03-functions/exercises/` 폴더를 VS Code로 열고(**File → Open Folder…**) `exercise.js`의 **TODO** 를 순서대로 채우세요. `index.html`을 Live Server로 열고 콘솔로 확인합니다.
`// TODO` 로 시작하는 줄은 주석이에요. 지우지 말고, **그 아래 빈 줄에** 코드를 치세요. 함수를 만든 뒤에는 꼭 **불러서** 결과를 출력해 확인하세요.

할 일 요약:
1. `formatPrice`를 **함수 선언식**으로 만들기 (`39000` → `'39,000원'`)
2. `getShippingFee`를 **화살표 함수 + 삼항 연산자**로 만들기 (5만 원 이상 0, 아니면 3000)
3. 퍼센트(20)를 받아 할인가를 돌려주는 `getDiscountedPrice` 만들기
4. `'린넨 셔츠 2개를 장바구니에 담았어요.'`를 돌려주는 `makeCartMessage`를 템플릿 리터럴로 만들기
5. 함수들을 함께 써서 `'최종 결제 금액: 42,200원'` 출력하기

### 도전 과제 — 주문 영수증 함수
> 🟢 **AI 써도 돼요** — 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 해요

`exercises/challenge.js`에 직접 설계해 보세요. (힌트만 있어요!)
- 먼저 `exercises/index.html`을 열어 `<!-- <script src="challenge.js"></script> -->` 줄에서 **`<!--` 와 `-->` 를 지워야** challenge.js가 실행돼요.
- 두 파일은 한 페이지에서 함께 실행돼요. 그래서 기본 과제에서 만든 `formatPrice`, `getShippingFee`를 **그대로 불러 쓸 수 있어요.** 대신 같은 이름은 **어떤 방식으로든 다시 만들지 마세요.** (예: `const getShippingFee = ...` 를 또 만들면 `Identifier 'getShippingFee' has already been declared` 오류가 나요.)
- 가격·수량·회원 여부를 받아 최종 결제 금액을 돌려주는 `calcOrder` (회원 10% 할인 → 할인 후 금액으로 배송비 결정)
- 상품 이름까지 받아 영수증 여섯 줄을 출력하는 `printReceipt`
- 확인: `calcOrder(39000, 2, true)` → `70200`, `calcOrder(29000, 1, false)` → `32000`

정답은 `solutions/` 폴더에 있어요. **먼저 스스로 끝까지 해 본 다음** 비교하세요.

---

## 자주 나는 오류

| 증상 (콘솔 메시지) | 원인 | 해결 |
|---|---|---|
| 함수를 만들었는데 아무것도 안 나옴 | 함수를 **부르지 않음** | 아래에 `함수이름();` 쓰기 |
| 결과가 `undefined` | ① `return`을 빠뜨림 ② 화살표 함수에 `{ }`를 쓰고 `return`을 안 씀 | `return` 쓰기, 또는 한 줄이면 `{ }` 빼기 |
| 문장에 `undefined`가 섞여 나옴 (`안녕하세요, undefined님!`) | 함수를 부를 때 값을 안 넣음 / 순서가 틀림 | 매개변수 개수·순서대로 값 넣기 |
| `${name}`이 글자 그대로 출력됨 | 백틱 대신 작은따옴표 `'` 를 씀 | 백틱 `` ` `` 으로 감싸기 |
| `Uncaught ReferenceError: message is not defined` (오류 줄 **아래만** 멈춤) | 함수 안에서 만든 변수를 밖에서 씀 (스코프) | 필요한 값은 `return`으로 돌려받기 |
| `Uncaught ReferenceError: Cannot access 'double' before initialization` (오류 줄 **아래만** 멈춤) | 화살표 함수를 만든 줄보다 **위에서** 부름 | 함수 만든 줄 아래로 옮기기 |
| `Uncaught ReferenceError: sayHelo is not defined` (오류 줄 **아래만** 멈춤) | 함수 이름 오타 | 만들 때와 부를 때 이름을 똑같이 |
| `Uncaught SyntaxError: Identifier 'total' has already been declared` (**다른 출력도 전부 사라짐**) | 같은 이름의 변수·함수를 또 만듦 (같은 페이지의 다른 script 파일에서 만든 이름 포함) | 같은 이름은 어떤 방식으로든 다시 만들지 말고 새 이름 쓰기 |
| `Uncaught SyntaxError: Invalid or unexpected token` (**다른 출력도 전부 사라짐**) | `39000.toLocaleString()` 처럼 숫자 바로 뒤에 점 | 변수에 담아서 `price.toLocaleString()` |

## 오늘의 체크리스트
- [ ] 함수를 "만들기"와 "부르기"로 나눠 설명할 수 있다
- [ ] 매개변수와 인수의 차이를 말할 수 있다
- [ ] `return`이 없으면 왜 `undefined`가 나오는지 설명할 수 있다
- [ ] 같은 함수를 `function`과 `=>` 두 가지로 쓸 수 있다
- [ ] 백틱과 `${}`로 `'린넨 셔츠 - 39,000원'` 같은 문장을 만들 수 있다

## 다음 시간 예고
지금은 상품 하나하나를 변수로 만들었죠? 상품이 8개, 100개가 되면 어떡할까요?
다음 시간에는 여러 값을 한 줄로 담는 **배열**, 상품 하나의 정보를 묶는 **객체**를 배우고, 오늘 만든 화살표 함수로 상품 목록을 **거르고(`filter`), 바꾸고(`map`), 찾는(`find`)** 법을 익힙니다. Day 08 상품 카드 앱과 React의 핵심 문법 대부분이 다음 시간에 나와요!
