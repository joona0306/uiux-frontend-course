# JS 디버깅 연습 (DevTools·오류 읽기)

> 📅 과정 83~84일차 · [218일 목차](../../README.md)

> 🤖 **AI 사용**: 🔴 따라 치기·실습 과제는 **AI 없이** · 🟡 막히면 "정답 코드 말고 **힌트만** 줘"로 묻기 · 🟢 도전 과제는 AI를 써도 돼요. 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 내 것이에요 ([왜?](../../00-web/w01-start/README.md#ai를-쓰는-규칙))

> ⏱ **수업 시간**(예정): 이 회차는 **이틀**이에요(하루 4교시, 교시마다 수업 50분 + 쉬는 시간 10분). 강사 설명 총 78분 · 훈련생 실습 총 322분 = 수업 400분. 어느 날 몇 교시에 하는지는 절 제목 아래 `[첫날 N교시]` 를 보세요. 늦어져도 괜찮아요 — 기본 과제까지가 목표예요

> 코드는 처음부터 완벽하게 쓰는 게 아니라, **틀린 곳을 빨리 찾아 고치는 것**이 실력이에요.
> 오늘은 일부러 고장 낸 작은 가게를 하나씩 고치며 **Chrome 개발자 도구(DevTools)** 의 Console·Network·Sources를 손에 익혀요. Figma에서 레이어가 안 보일 때 레이어 패널·속성 패널을 차례로 확인하듯, 코드도 **보는 순서**가 있어요.

> ✍️ **오늘의 약속**: 코드는 복사하지 말고 **직접 쳐 보세요.** 오늘은 **일부러 틀린 코드도 그대로** 칩니다. 오타가 어디서 어떻게 드러나는지 보는 날이에요.
> 막히면 `examples/` 폴더의 완성본(버그를 다 고친 모습)과 **한 줄씩** 비교해 보세요.

> ⚠️ Day 07·08처럼 오늘도 **반드시 Live Server로** 엽니다. (`import`와 `fetch`를 써요)

## 오늘의 목표

> ⏱ [첫날 1교시] 강사 설명 3분

- [ ] 콘솔 오류 메시지에서 **오류 이름·내용·파일과 줄 번호·호출 순서**를 읽고, 원인이 있는 줄을 찾을 수 있다.
- [ ] Sources 패널에서 **중단점**을 걸어 코드를 멈추고, 그 순간의 변수 값을 확인할 수 있다.
- [ ] `console.table`과 Network 패널로 데이터와 파일 요청이 맞는지 확인할 수 있다.

## 오늘 쓰는 말 (용어 사전)

> ⏱ [첫날 1교시] 강사 설명 5분

| 용어 | 쉬운 뜻 |
|---|---|
| 버그 (Bug) | 코드가 생각과 다르게 동작하는 것. 오류 메시지가 나는 버그도, **안 나는** 버그도 있어요 |
| 디버깅 (Debugging) | 버그를 찾아 고치는 일 |
| DevTools (데브툴즈, 개발자 도구) | 브라우저 안의 점검 도구 모음. F12 (Mac은 `Cmd + Option + I`) |
| Console 패널 | 오류 메시지와 `console.log` 출력을 보는 곳 (Day 01부터 써 온 그곳) |
| Elements 패널 | 지금 화면의 HTML(DOM)과 CSS를 보는 곳 (Day 05) |
| Network 패널 | 페이지가 **어떤 파일을 요청했고, 잘 받았는지** 보는 곳 |
| Sources 패널 | 코드 파일을 열어 **중단점**을 걸고 한 줄씩 실행해 보는 곳 |
| 중단점 (Breakpoint, 브레이크포인트) | "이 줄에 오면 **멈춰**" 표시. 멈춘 순간의 변수 값을 볼 수 있어요. 프로토타입을 한 프레임씩 넘겨 보는 것과 비슷해요 |
| Scope (스코프) 칸 | 멈춘 순간 **쓸 수 있는 변수와 그 값** 목록 (Day 03 스코프와 같은 말) |
| 호출 순서 (Call stack, 콜 스택) | "어떤 함수가 어떤 함수를 불러서 여기까지 왔나" 목록. 오류 메시지 아래 `at …` 줄들 |
| `console.table` | 배열·객체를 **표**로 보여 주는 출력 |
| 상태 코드 (Status) | 파일 요청 결과 번호. `200` 성공, `404` 그런 파일 없음 (Day 07) |
| `ReferenceError` | "그런 **이름**이 없어요" (오타, 안 만든 변수) |
| `TypeError` | "그 값으로는 그 일을 **못 해요**" (`null`에 `addEventListener`, 배열 아닌 것에 `filter` 등) |
| `SyntaxError` | "**문법**이 틀려서 읽을 수 없어요" → 파일 전체가 실행되지 않아요 |

---

## 준비하기

> ⏱ [첫날 1교시] 강사 설명 총 5분 · 훈련생 실습 총 9분 (합계 14분)

1. `js-day08a` 폴더를 만들고 VS Code로 엽니다 (**File → Open Folder…**).
2. 강의 자료 `day08a-debugging/examples/`에서 아래를 **복사**합니다. (`main.js`는 복사하지 마세요. 오늘 직접 쳐요.)
   - `index.html` — 연습 가게 화면 (Day 08 앱과 같은 클래스 이름, 카테고리 버튼은 없는 간단한 버전)
   - `style.css` — Day 08과 같은 공통 디자인
   - `card.js` — 상품 카드 하나를 만드는 함수 (Day 07 `card.js`와 같아요)
   - `utils.js` — `formatPrice` 한 줄 (Day 07·08과 같아요)
   - `data` 폴더 — `products.json` (상품 8개)
   - `images` 폴더 — 상품 사진 8장
3. 새 파일 `main.js`를 만듭니다. (비어 있는 채로 두세요.)

```
js-day08a/
├─ index.html     ← 복사
├─ main.js        ← 직접 침 (오늘은 일부러 틀린 줄도 쳐요)
├─ card.js        ← 복사
├─ utils.js       ← 복사
├─ style.css      ← 복사
├─ data/
│  └─ products.json  ← 복사
└─ images/        ← 폴더째 복사 (index.html 바로 옆)
```

> 💡 README에 적은 줄 번호(`main.js:18` 같은 것)는 코드 블록을 **빈 줄까지 그대로** 치고, **Step과 Step 사이에만 빈 줄 하나**(같은 함수를 나눠 친 블록끼리는 빈 줄 없이 바로 이어서) 넣었을 때의 번호예요(Chrome에서 확인). 6절의 번호는 Step 8까지 고친 파일 기준이에요. 빈 줄을 다르게 넣으면 숫자가 조금 달라지니, 숫자보다 "어느 함수의 어느 줄"인지를 보세요.

---

> 🔴 여기부터 실습 과제까지 **따라 치기는 AI 없이** · 막히면 🟡 "정답 말고 **힌트만** 줘"

## 1. DevTools 지도 — 무엇을 어디서 보나

> ⏱ [첫날 1교시] 강사 설명 총 8분 · 훈련생 실습 총 18분 (합계 26분)

### 개념 이해

⏱ 강사 설명 8분

버그를 만나면 "어디가 틀렸지?"를 **차례대로** 좁혀 가요. 패널마다 맡은 질문이 달라요.

| 질문 | 패널 | Figma로 치면 |
|---|---|---|
| 빨간 오류가 났나? 어느 줄에서? | **Console** | 파일을 열었더니 "누락된 폰트" 경고가 뜨는 것 |
| 화면의 HTML·클래스가 생각대로인가? | **Elements** | 레이어 패널 |
| 파일(JS, JSON, 사진)을 잘 받아 왔나? | **Network** | 라이브러리·이미지가 연결되어 있나 |
| 코드가 **그 순간** 어떤 값을 들고 있나? | **Sources** (중단점) | 프로토타입을 한 단계씩 넘겨 보기 |

**디버깅 순서(오늘 계속 쓸 순서):**
1. Console에 **빨간 줄**이 있나 → 있으면 오류 이름·내용·줄 번호부터 읽기
2. 오류가 **없는데** 이상하면 → 값을 직접 보기 (`console.log`, `console.table`, 중단점)
3. 데이터·사진이 안 오면 → Network에서 그 파일의 **Status** 보기

### ✍️ 따라 치기 — Step 1. 연습 가게 준비하기

⏱ 훈련생 실습 14분

준비하기에서 복사한 `index.html`을 VS Code에서 열어 **읽기만** 하세요. 그다음 **Open with Live Server**로 엽니다.

```html
  <header class="header">
    <h1>MY SHOP</h1>
    <input class="search" type="text" placeholder="상품 이름 검색">
  </header>

  <p class="result-count">불러오는 중...</p>
  <ul class="product-list"></ul>
  <p class="empty" hidden>조건에 맞는 상품이 없어요.</p>
```

### 🔍 결과 확인

⏱ 훈련생 실습 4분

- 화면: **MY SHOP**, 검색창, `불러오는 중...`만 보여요. `main.js`가 비어 있으니까요.
- F12를 열고 위쪽 탭 이름을 확인해 보세요: **Elements**, **Console**, **Sources**, **Network** … (창이 좁으면 `»` 안에 숨어 있어요.)

---

## 2. Console — 오류 메시지 읽는 법

> ⏱ [첫날 1~3교시] 강사 설명 총 13분 · 훈련생 실습 총 60분 (합계 73분)

### 개념 이해

⏱ 강사 설명 9분

오류 메시지는 무서운 글이 아니라 **"어디가 왜 틀렸는지" 적힌 안내문**이에요. 오늘 실제로 만날 메시지로 읽는 법을 정리해 볼게요.

```
ReferenceError: emptyMesage is not defined          ← ① 오류 이름  ② 내용
    at render (main.js:18:3)                         ← ③ 오류가 "난" 곳: render 함수, main.js 18번째 줄 3번째 글자
    at loadProducts (main.js:28:5)                   ← ④ 그 render 를 부른 곳: loadProducts 함수, 28번째 줄
```

| 조각 | 읽는 법 |
|---|---|
| ① 오류 이름 | `ReferenceError` = 그런 이름 없음 / `TypeError` = 그 값으로 그 일을 못 함 / `SyntaxError` = 문법 틀림 |
| ② 내용 | `emptyMesage is not defined` → "emptyMesage라는 이름이 정의되지 않았어요" |
| ③ 첫 번째 `at` 줄 | 오류가 **실제로 난** 함수와 줄. 오른쪽 `main.js:18`을 누르면 그 줄로 가요 |
| ④ 그 아래 `at` 줄들 | **누가 불렀는지** 거꾸로 올라가는 목록(호출 순서). 아래에서 위로 읽으면 "loadProducts가 render를 불렀고, render 안에서 오류" |
| 앞에 `Uncaught`가 붙으면 | 아무도 받아 주지 않은 오류. `try...catch`가 받아서 `console.error`로 찍은 오류에는 안 붙어요 |

### ✍️ 따라 치기 — Step 2. 상태와 화면 요소 준비하기

⏱ 훈련생 실습 15분

`main.js`에 칩니다.

> ⚠️ **이 Step에는 일부러 넣은 실수가 하나 있어요.** 고치지 말고 **보이는 그대로** 쳐 두세요. 어디서 어떻게 드러나는지는 Step 6에서 확인해요.

```js
import createProductCard from './card.js';

let products = [];
let searchText = '';

const searchInput = document.querySelector('.serch');
const countText = document.querySelector('.result-count');
const productList = document.querySelector('.product-list');
const emptyMessage = document.querySelector('.empty');
```

### 🔍 결과 확인

⏱ 훈련생 실습 3분

저장해도 화면은 그대로, **콘솔에도 오류가 없어요.** 실수가 있는데도요! `querySelector`는 못 찾으면 오류를 내지 않고 조용히 `null`을 돌려줄 뿐이에요(Day 05). 오류는 그 `null`을 **쓰려고 할 때** 나요.

### ✍️ 따라 치기 — Step 3. render 함수 만들기

⏱ 훈련생 실습 15분

`main.js` 맨 아래에 이어서 칩니다.

> ⚠️ **이 Step에도 일부러 넣은 오타가 하나 있어요.** 그대로 쳐 두세요.

```js
function render() {
  const visibleProducts = products.filter((product) => product.name.includes(searchText));

  productList.innerHTML = '';
  productList.append(...visibleProducts.map((product) => createProductCard(product)));

  countText.textContent = `${visibleProducts.length}개 상품`;
  emptyMesage.hidden = visibleProducts.length > 0;
}
```

| 코드 | 뜻 |
|---|---|
| `productList.append(...visibleProducts.map(...))` | Day 08에서 두 줄(`const cards = ...`, `append(...cards)`)로 쓴 것을 한 줄로. `map`이 돌려준 카드 배열을 바로 펼쳐 넣어요 |

### ✍️ 따라 치기 — Step 4. 데이터 불러와서 그리기

⏱ 훈련생 실습 20분

`main.js` 맨 아래에 이어서 칩니다. Day 08 Step 5와 같아요. 코드 블록 **두 개를 다 친 다음에** 저장하세요.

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

⏱ 훈련생 실습 3분

Step 3의 오타는 **언제** 문제를 일으킬까요? 저장하자마자? 아니면 `render()`가 **불릴 때**? 그리고 화면에는 카드가 보일까요, 안 보일까요?

### 🔍 결과 확인

⏱ 훈련생 실습 4분

- 화면: 카드 **8장이 보이는데**, 개수 자리에는 `상품을 불러오지 못했어요. 잠시 후 다시 시도해 주세요.` 이상하죠?
- 콘솔:
  ```
  ReferenceError: emptyMesage is not defined
      at render (main.js:18:3)
      at loadProducts (main.js:28:5)
  ```
- 읽어 보기: `render` 안에서 `emptyMesage`라는 이름을 못 찾았어요. 그 `render`는 `loadProducts`가 불렀고요. `render`는 카드를 그리고 개수까지 쓴 **다음 줄**에서 멈췄고, 오류가 `catch`로 넘어가서 개수 자리가 "불러오지 못했어요"로 **덮어써졌어요.** 그래서 카드는 있는데 실패 문구가 보였던 거예요.
- `main.js:18`을 눌러 그 줄로 가서, `emptyMesage`를 **`emptyMessage`** 로 고치고 저장하세요. → 카드 8장, `8개 상품`.

### 💡 왜 화면 문구와 콘솔이 다를까?

⏱ 강사 설명 4분

Day 07에서 `catch`가 두 사람을 챙긴다고 했죠. **사용자**에게는 "불러오지 못했어요"(쉬운 말), **개발자**에게는 `console.error`(정확한 오류). 화면 문구만 보고 "파일 이름이 틀렸나?" 하고 헤매지 말고, **콘솔의 오류 이름부터** 보세요. 이번엔 파일이 아니라 오타였어요.

---

## 3. console.table과 Network — 데이터와 파일 확인

> ⏱ [첫날 3~4교시] 강사 설명 총 8분 · 훈련생 실습 총 28분 (합계 36분)

### ✍️ 따라 치기 — Step 5. console.table 로 데이터 들여다보기

⏱ 훈련생 실습 9분

`loadProducts` 함수 안, `products = await response.json();` 줄 **바로 아래**에 한 줄 추가합니다.

```js
    products = await response.json();
    console.table(products); // ← 새로 추가
    render();
```

### 🔍 결과 확인

⏱ 훈련생 실습 4분

콘솔에 **표**가 나와요. 첫 칸 `(index)`는 배열 번호(0~7), 그 옆으로 `id`, `name`, `category`, `price`, `image`, `liked` 칸이 있어요. `console.log`로 찍으면 ▶를 하나하나 펼쳐야 하는데, 표로 보면 **어느 상품의 어느 값이 이상한지** 한눈에 보여요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 6분

| 코드 | 뜻 |
|---|---|
| `console.table(products)` | 객체가 든 배열을 표로. 객체의 **키**가 칸 이름이 돼요 |

> 📌 모듈 안의 변수는 콘솔 입력줄에서 안 보여요(Day 07). 콘솔에 `products`를 직접 치면 `ReferenceError: products is not defined`예요. 그래서 오늘처럼 **코드 안에** `console.table`을 넣어 찍어요.

### Network 패널 보기

⏱ 강사 설명 2분 · 훈련생 실습 4분

1. F12 → **Network** 탭을 엽니다.
2. **새로고침(F5)** 합니다. Network는 **열려 있는 동안의 요청만** 기록해서, 열고 나서 새로고침해야 보여요(Chrome 공식 문서).
3. 줄마다 파일 하나예요: `index.html`, `style.css`, `main.js`, `card.js`, `utils.js`, `products.json`, `shirt.jpg` …
4. **Status** 칸이 모두 `200`(성공)인지 보세요. (`304`가 보이면 "바뀐 게 없어서 저장해 둔 것을 썼다"는 뜻이라 괜찮아요.)
5. `products.json` 줄을 누르고 **Preview** 탭을 보면 받은 데이터가 펼쳐져 보여요. **Response** 탭은 받은 글자 그대로예요.

### 💥 일부러 틀려 보기 ① — 없는 파일

⏱ 훈련생 실습 6분

Step 4의 `fetch('./data/products.json')`을 `fetch('./data/product.json')`(s 빠짐)으로 고치고 저장하세요.
- 화면: `상품을 불러오지 못했어요...`, 카드 없음
- Console:
  ```
  GET http://127.0.0.1:5500/data/product.json 404 (Not Found)
  Error: 상품을 불러오지 못했어요 (상태 코드 404)
      at loadProducts (main.js:25:13)
  ```
  (주소의 숫자 부분은 Live Server 설정에 따라 달라요. `Failed to load resource: the server responded with a status of 404 (Not Found)`처럼 보이기도 해요.)
- Network: `product.json` 줄이 **빨간색**, Status `404`.
- 두 번째 오류는 우리가 Step 4에서 `throw`한 오류예요. `response.ok` 확인 덕분에 원인(404)이 메시지에 그대로 들어 있어요(Day 07).

다시 `products.json`으로 고쳐 두세요.

### 🔧 바꿔보기

⏱ 훈련생 실습 5분

- Network 패널 위쪽의 **No throttling** 칸을 눌러 느린 인터넷(예: **3G**)을 고르고 새로고침해 보세요. `불러오는 중...`이 한참 보이다가 카드가 나와요. 디자인한 **로딩 상태**가 실제로 어떻게 보이는지 확인하는 방법이에요. (항목 이름은 Chrome 버전에 따라 조금 달라요.)
  **확인했으면 꼭 `No throttling`으로 돌려 두세요.** 안 돌리면 다른 사이트도 계속 느려요.

---

## 4. Sources — 중단점으로 멈춰서 보기

> ⏱ [첫날 4교시] 강사 설명 총 10분 · 훈련생 실습 총 29분 (합계 39분)

### ✍️ 따라 치기 — Step 6. 검색창 연결하기

⏱ 훈련생 실습 10분

`main.js` 맨 아래에 이어서 칩니다.

> ⚠️ **이 Step에도 일부러 넣은 실수가 하나 있어요.** 그대로 쳐 두세요.

```js
searchInput.addEventListener('input', (event) => {
  searchText = event.target.value.trim;
  render();
});
```

### 🤔 예상해 보기

⏱ 훈련생 실습 3분

저장하면 콘솔에 오류가 날까요? 난다면 **어느 Step의 줄**을 가리킬까요?

### 🔍 결과 확인

⏱ 훈련생 실습 4분

```
Uncaught TypeError: Cannot read properties of null (reading 'addEventListener')
    at main.js:38:13
```
- 읽어 보기: `null`에서 `addEventListener`를 읽을 수 없대요. 줄 번호는 **Step 6**의 `searchInput.addEventListener` 줄이에요.
- 그런데 Step 6 코드는 문제가 없어 보여요. **`searchInput`이 왜 `null`이지?** → 그 값을 만든 곳(Step 2)으로 거슬러 올라가요. `'.serch'` — 오타예요! Step 2에서 오류가 안 났던 이유가 이거였어요.
- **오류가 난 줄 ≠ 원인이 있는 줄.** 점(`.`) 앞의 값이 `null`/`undefined`면, 그 값을 **만든 곳**을 찾아가세요.

Step 2의 `'.serch'`를 **`'.search'`** 로 고치고 저장하세요. 오류가 사라졌어요. 이제 검색창에 `셔츠`를 쳐 보세요…

→ **`0개 상품`**, `조건에 맞는 상품이 없어요.` 오류는 **하나도 없어요.** 무엇을 쳐도 0개예요. 이럴 때 중단점을 써요.

### ✍️ 따라 치기 — Step 7. 중단점으로 한 줄씩 따라가기

⏱ 훈련생 실습 8분

이번 Step은 코드를 치지 않고 **Sources 패널**을 써요.
1. F12 → **Sources** 탭 → 왼쪽 파일 목록에서 `main.js`를 누릅니다.
2. 가운데 코드에서 `searchText = event.target.value.trim;` 줄의 **줄 번호**를 누르세요. 파란 표시가 생겨요. 이게 **중단점**이에요(Chrome 공식 문서: 줄 번호를 누르면 파란 아이콘).
3. 검색창에 `셔` 한 글자를 칩니다. → 페이지가 **멈추고**, 그 줄이 강조돼요. 화면 위에 "멈춤(Paused)" 표시가 뜨기도 해요.
4. 오른쪽 **Scope** 칸을 보세요. `searchText`가 아직 `''`예요(이 줄을 **실행하기 직전**에 멈췄으니까요). Scope에서 못 찾겠으면, 코드의 `searchText` 글자 위에 마우스를 올려도 값이 떠요.
5. 오른쪽 위의 **Step over next function call** 버튼(⤼ 모양, "다음 줄로")을 한 번 누르세요. 그 줄이 실행되고 다음 줄(`render();`)에서 멈춰요.
6. 다시 `searchText`를 보세요. → **`ƒ trim()`** 처럼 **함수**가 들어 있어요! 글자가 아니라요.
7. **Resume script execution** 버튼(▶ 모양)을 눌러 계속 실행시키고, 줄 번호의 파란 표시를 **다시 눌러** 중단점을 지우세요.

### 🔍 결과 확인 — 원인

⏱ 훈련생 실습 4분

`.trim`은 "자르는 **기능** 자체"이고, `.trim()`처럼 **괄호를 붙여야** 실행돼서 잘린 글자를 돌려줘요(Day 03: 함수는 `()`를 붙여야 실행). 그래서 `searchText`에 함수가 들어갔고, 상품 이름에 그 함수 모양 글자가 들어 있을 리 없으니 늘 0개였어요.
Step 6을 `searchText = event.target.value.trim();`으로 고치고 저장하세요. → `셔츠` 검색에 `1개 상품`.

### 한 줄씩 뜯어보기

⏱ 강사 설명 10분

| 버튼 · 칸 | 하는 일 |
|---|---|
| 줄 번호 클릭 | 중단점 걸기 / 다시 누르면 지우기 |
| **Resume script execution** (▶) | 다음 중단점까지 계속 실행 |
| **Step over next function call** | 지금 줄을 실행하고 **다음 줄**에서 멈추기 (함수 안으로 들어가지 않음) |
| **Step into next function call** | 지금 줄에서 부르는 **함수 안으로** 들어가 멈추기 |
| **Scope** | 지금 쓸 수 있는 변수와 값 |
| **Watch** | 계속 지켜볼 식을 적어 두는 칸 (**Add watch expression**) |

> 💡 코드에 `debugger;` 한 줄을 써 두면, DevTools가 열려 있을 때 그 줄에서 멈춰요. 줄 번호를 누른 것과 같아요(Chrome 공식 문서). 다 쓰면 꼭 지우세요.

> 💡 "버튼을 눌렀는데 아무 일도 안 일어나요" 같은 때는 Sources 오른쪽 **Event Listener Breakpoints → Mouse → click**에 체크해 두면, 클릭 리스너가 실행되는 순간 멈춰요. **안 멈추면** 리스너가 아예 안 달린 거예요(이벤트 이름 오타, 선택자 오타).

---

## 5. 오류가 안 나는 버그 — 값을 직접 보기

> ⏱ [첫날 4교시~둘째 날 1교시] 강사 설명 총 4분 · 훈련생 실습 총 20분 (합계 24분)

### ✍️ 따라 치기 — Step 8. 좋아요 개수 보여 주기

⏱ 훈련생 실습 8분

Step 3 `render` 함수 안의 `countText.textContent = ...` 줄을 아래 **두 줄**로 바꿉니다.

> ⚠️ **일부러 넣은 실수가 하나 있어요.** 그대로 쳐 두세요.

```js
  const likedCount = products.filter((product) => product.liked = true).length;
  countText.textContent = `${visibleProducts.length}개 상품 · 좋아요 ${likedCount}개`;
```

### 🤔 예상해 보기

⏱ 훈련생 실습 3분

`products.json`의 상품은 모두 `"liked": false`예요. 좋아요는 몇 개로 나와야 맞을까요?

### 🔍 결과 확인

⏱ 훈련생 실습 4분

- 처음 화면: `8개 상품 · 좋아요 8개` — 0개여야 하는데 8개!
- 검색창에 아무 글자나 쳤다 지워 보세요. → 하트가 **전부 ♥** 로 바뀌어요!
- 오류는 **없어요.**

값을 직접 봐요. `render` 함수 안 맨 끝(마지막 `}` 바로 위)에 `console.table(products);`를 잠깐 넣고 저장한 뒤, 검색창에 한 글자를 쳐 보세요. → 표의 `liked` 칸이 **모두 `true`**. 데이터가 **바뀌어 버렸어요.**

### 💡 원인

⏱ 강사 설명 4분

`product.liked = true` — 등호가 **하나**예요. 비교가 아니라 "**넣어라**"(Day 01)라서, `filter`가 상품마다 `liked`에 `true`를 **넣어 버렸어요.** Day 04 자주 나는 오류 표의 "`=` 한 개를 씀"과 같은 실수예요.
`(product) => product.liked`로 고치세요(`liked`가 이미 `true`/`false`라 그대로 조건이 돼요). 그리고 넣어 둔 `console.table(products);` 줄은 지우세요. 새로고침하면 `좋아요 0개`.

### 🔧 바꿔보기

⏱ 훈련생 실습 5분

- `data/products.json`에서 아무 상품의 `"liked": false`를 `"liked": true`로 고치고 저장하면? → `좋아요 1개`, 그 카드는 ♥. 확인했으면 되돌려 두세요.

---

## 6. 흔한 오류 모아 보기

> ⏱ [둘째 날 1교시] 강사 설명 총 11분 · 훈련생 실습 총 10분 (합계 21분)

### 💥 일부러 틀려 보기 ② — await 빼먹기

⏱ 훈련생 실습 5분

Step 4의 `products = await response.json();`에서 `await`를 지우고 저장하세요.
- 화면: `상품을 불러오지 못했어요...`
- Console: Step 5의 `console.table`이 상품 표 대신 **Promise** 하나를 보여 주고, 그 아래에
  ```
  TypeError: products.filter is not a function
      at render (main.js:12:36)
      at loadProducts (main.js:30:5)
  ```
- 읽어 보기: "`products.filter`는 함수가 아니에요" → `products`가 **배열이 아니라는** 뜻이에요. 표를 보니 Promise(진동벨, Day 07)가 들어 있죠. 기다리지 않고 진동벨을 그대로 담았어요.

다시 `await`를 붙여 두세요.

### 💥 일부러 틀려 보기 ③ — 괄호 하나 지우기

⏱ 훈련생 실습 5분

Step 3 `render` 함수의 **마지막 `}`** 를 지우고 저장하세요.
- 화면: `불러오는 중...`에서 멈춤, 카드 없음
- Console: `Uncaught SyntaxError: Unexpected end of input`
- `SyntaxError`는 다른 오류와 달라요. 파일을 **읽는 단계**에서 막혀서 `main.js`가 **한 줄도 실행되지 않아요.** 그래서 `loadProducts()`도 안 불렸어요. 콘솔이 조용하거나 화면이 하나도 안 바뀌면 SyntaxError부터 의심하세요. VS Code에서 괄호 옆에 커서를 두면 짝이 되는 괄호가 표시돼요.

`}`를 다시 넣어 두세요.

### 오늘 만난 오류 한 장 정리

⏱ 강사 설명 11분

| 메시지 (앞부분) | 오류 종류 | 먼저 볼 곳 |
|---|---|---|
| `X is not defined` | ReferenceError — 이름 오타, 안 만든 변수 | 그 이름의 철자, 만든 곳 |
| `Cannot read properties of null (reading 'Y')` | TypeError — 점 앞이 `null` | 그 값을 만든 `querySelector`의 선택자 |
| `Cannot read properties of undefined (reading 'Y')` | TypeError — 점 앞이 `undefined` | `find` 결과, 없는 번호, 없는 속성 |
| `X.Y is not a function` | TypeError — 그 값에 그런 메서드가 없음 | X가 생각한 종류(배열? 요소?)인지 `console.log` |
| `Unexpected end of input` / `Unexpected token` | SyntaxError — 괄호·쉼표·따옴표 짝 | 파일 전체가 멈춤. 괄호 짝부터 |
| `404 (Not Found)` | 파일 요청 실패 | Network의 Status, 경로·파일 이름 |
| (메시지 없음) 화면만 이상 | 논리 버그 — `=`와 `===`, 괄호 빠진 `trim`, `&&`/`\|\|` | `console.log`·`console.table`·중단점으로 **값 보기** |

---

## 실습 과제

> ⏱ [둘째 날 1~4교시] 훈련생 실습 143분

### 기본 과제 — 고장 난 상품 앱 고치기

⏱ 훈련생 실습 90분

> 🔴 **AI 없이** 해요 · 막히면 🟡 "정답 말고 **힌트만** 줘"

강의 자료 `day08a-debugging/exercises/` 폴더를 VS Code로 열고 **`index.html`을 Live Server로** 엽니다. `exercise.js`는 Day 08 상품 앱인데 **버그가 7개** 숨어 있어요. 코드를 새로 쓰지 말고, DevTools로 **찾아서 그 줄만** 고치세요. 고칠 때마다 `bug-log.md`(버그 기록표)에 한 줄씩 적어요.

증상 목록 (앞의 버그가 뒤의 버그를 가리고 있으니 **이 순서**대로 고치면 쉬워요):
1. 화면이 `불러오는 중...`에서 멈춰 있다.
2. (1을 고치면) `상품을 불러오지 못했어요...`가 뜬다.
3. (2를 고치면) 오류는 없는데 `0개 상품`이다.
4. (3을 고치면) 카드는 나오는데 사진이 안 보인다.
5. 카테고리 버튼을 눌러도 아무 반응이 없다. 오류도 없다.
6. 검색어를 쳐도 바로 안 걸러지고, Enter를 쳐야 걸러진다.
7. 하트를 눌러도 ♡ 그대로다.

### 도전 과제 — 오류 메시지가 안 나는 버그 3개

⏱ 훈련생 실습 28분

> 🟢 **AI 써도 돼요** — 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 해요

`exercises/challenge.html`을 Live Server로 열어요. `challenge.js`는 Day 08 도전 과제(정렬·좋아요만 보기) 앱인데, **콘솔은 조용한데** 화면이 이상해요. 힌트만 있어요!
- `상의`를 누르면 버튼은 검게 바뀌는데 `0개 상품`이에요. (힌트: `console.log(JSON.stringify(selectedCategory))`로 찍어 보면 글자 앞뒤에 무엇이 붙어 있는지 보여요. `challenge.html`의 버튼 HTML도 보세요.)
- `신발`을 고른 채로 `낮은 가격순`을 고르면 신발이 아닌 상품까지 8개가 다 나와요. 그리고 다시 `기본순`으로 바꿔도 순서가 안 돌아와요. (힌트: `sort`는 원래 배열을 바꿔요 — Day 08 도전 과제 정답 주석)
- `♥ 좋아요만`을 한 번 켜면 다시 꺼지지 않아요.

정답은 `solutions/` 폴더에 있어요(`bug-log.md` 정답 예시 포함). **먼저 스스로 끝까지 해 본 다음** 비교하세요.

### 🤖 AI 실무 — 가설-검증 디버깅 기록

⏱ 훈련생 실습 25분

> 🟢 **AI 써요** — 이 회차의 🔴 과제(따라 치기·기본 과제)를 **AI 없이** 끝낸 뒤에 해요. 일하는 순서는 [AI 실무 7단계](../../docs/AI-실무-설계.md#ai-실무-7단계) 그대로예요. [로드맵](../../docs/AI-실무-설계.md#2-여섯-단계-로드맵)에서는 **2단계 · AI와 짝 디버깅** 이에요.

| 도구 | AI 역할 | 오늘 익히는 실무 기술 |
|---|---|---|
| Claude · ChatGPT · Gemini 중 하나 (무료 플랜 가능) | 짝 디버거 | 디버깅 **기록 남기기** |

1. **맥락 주기**: 오늘 연습 문제 중 하나의 오류 메시지를 그대로 복사해요.
2. **요청(사양)**: 아래를 붙여 넣고 `[ ]` 를 내 내용으로 채워요.

```text
오류: [그대로]. 관련 코드: [코드]. 이미 확인한 것: [무엇].
원인 가설을 확률 순으로 3개, 각각 DevTools에서 확인할 방법과 함께.
```

3. **검증**: 가설 → 확인 결과 → 결론을 표로 남겨요. AI 가설 중 틀린 것도 지우지 말고 표시해요.
4. **기록**: AI 사용 기록 3칸(맡긴 것 / 내가 고친 것 / 한 줄씩 설명할 수 있나?)을 채워요.

---

## 자주 나는 오류

> ⏱ [둘째 날 4교시] 강사 설명 8분

| 증상 (콘솔 메시지) | 원인 | 해결 |
|---|---|---|
| 오류 줄 번호를 눌렀는데 멀쩡해 보이는 줄 | 점 앞의 값이 **다른 곳에서** 잘못 만들어짐 (오류 난 줄 ≠ 원인 줄) | 그 값을 만든 곳으로 거슬러 가기, `console.log`로 값 확인 |
| 화면에는 `불러오지 못했어요`인데 파일 이름은 맞음 | `try` 안 다른 줄(`render`, 카드 함수)의 오류도 `catch`로 감 | 콘솔의 오류 이름과 `at` 줄 읽기 |
| Network 패널이 텅 비어 있음 | Network를 연 **뒤에** 새로고침을 안 함 | F5로 새로고침 |
| 모든 사이트가 갑자기 느림 | Network 느린 인터넷 설정(3G 등)을 그대로 둠 | `No throttling`으로 되돌리기 |
| 페이지가 멈추고 아무것도 안 눌림 | 중단점에서 멈춰 있음 | Sources에서 **Resume**(▶), 중단점 지우기 |
| 줄 번호를 눌러도 파란 표시가 안 생김 | 빈 줄이나 주석 줄에 걸었음 / 다른 파일을 열고 있음 | 코드가 있는 줄, `main.js`가 맞는지 확인 |
| 콘솔에 `products`를 쳤더니 `ReferenceError: products is not defined` | 모듈 안 변수는 콘솔에서 안 보임 (Day 07) | 코드 안에 `console.log`/`console.table`, 또는 중단점에서 Scope 보기 |
| 고쳤는데도 같은 오류가 그대로 | 저장을 안 함 / 다른 폴더의 파일을 고침 | `Ctrl + S`, VS Code 위쪽 파일 경로 확인 |

## 오늘의 체크리스트

> ⏱ [둘째 날 4교시] 훈련생 실습 5분

- [ ] 오류 메시지에서 오류 이름·내용·줄 번호·호출 순서(`at` 줄)를 나눠 읽을 수 있다
- [ ] `ReferenceError`, `TypeError`, `SyntaxError`가 각각 무슨 뜻인지 말할 수 있다
- [ ] "오류 난 줄과 원인 줄이 다를 수 있다"를 예를 들어 설명할 수 있다
- [ ] Sources에서 중단점을 걸고, Step over로 한 줄 실행한 뒤 Scope에서 값을 볼 수 있다
- [ ] `console.table`로 배열 데이터를 표로 볼 수 있다
- [ ] Network에서 파일의 Status(200/404)를 확인할 수 있다
- [ ] 오류가 없는데 화면이 이상하면 "값 보기"부터 한다

## 다음 시간 예고

> ⏱ [둘째 날 4교시] 강사 설명 3분

다음 시간은 **JS 종합 복습**이에요. DOM·이벤트·fetch·async가 **어떤 순서로** 실행되는지 손으로 풀어 보고, 장바구니 미니 앱을 만들며 Day 01~08과 인터랙션·폼·디버깅까지 한 번에 묶어요. 오늘 익힌 "오류 읽기 → 값 보기" 순서는 앞으로 React에서도 그대로 써요.
복습 회차를 건너뛰는 반은 바로 **JS 마무리 실습**으로 가서, 퍼블리싱 실습(W18~W20) 페이지에 메뉴·슬라이드·모달 동작을 붙여요.
