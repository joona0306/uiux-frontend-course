# Day 07. 모듈과 fetch — 파일 나누기, 데이터 불러오기

> 📅 과정 79~80일차 · [218일 목차](../../README.md)

> 🤖 **AI 사용**: 🔴 따라 치기·실습 과제는 **AI 없이** · 🟡 막히면 "정답 코드 말고 **힌트만** 줘"로 묻기 · 🟢 도전 과제는 AI를 써도 돼요. 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 내 것이에요 ([왜?](../../00-web/w01-start/README.md#ai를-쓰는-규칙))

> ⏱ **수업 시간**(예정): 이 회차는 **이틀**이에요(하루 4교시, 교시마다 수업 50분 + 쉬는 시간 10분). 강사 설명 총 99분 · 훈련생 실습 총 301분 = 수업 400분. 어느 날 몇 교시에 하는지는 절 제목 아래 `[첫날 N교시]` 를 보세요. 늦어져도 괜찮아요 — 기본 과제까지가 목표예요

> Figma에서 자주 쓰는 컴포넌트는 **라이브러리 파일**로 빼 두고, 다른 파일에서 **가져다(Import)** 쓰죠?
> JS도 똑같아요. 오늘은 코드를 파일로 나눠 **내보내고(export) 가져오고(import)**, 상품 데이터를 **`products.json` 파일에서 불러와(fetch)** 카드로 그립니다.

> ✍️ **오늘의 약속**: 코드는 복사하지 말고 **직접 쳐 보세요.** 오타가 나고 그걸 고치는 과정이 공부입니다.
> 막히면 `examples/` 폴더의 완성본과 **한 줄씩** 비교해 보세요.

> ⚠️ **오늘부터 HTML은 반드시 Live Server로 엽니다.** 파일을 더블클릭해서 열면 오늘 배우는 `import`와 `fetch`가 **막혀요.** 왜 막히는지는 2절에서 직접 확인해요.

## 오늘의 목표

> ⏱ [첫날 1교시] 강사 설명 3분

- [ ] `export`와 `import`로 코드를 여러 파일(모듈)로 나눠 쓸 수 있다.
- [ ] JSON이 무엇인지, JS 객체와 무엇이 다른지 설명할 수 있다.
- [ ] `fetch` + `async`/`await` + `try...catch`로 `products.json`을 불러와 화면에 그리고, 실패하면 안내 문구를 보여 줄 수 있다.

## 오늘 쓰는 말 (용어 사전)

> ⏱ [첫날 1교시] 강사 설명 5분

| 용어 | 쉬운 뜻 |
|---|---|
| 모듈 (Module) | `import`/`export`를 쓸 수 있는 JS 파일. Figma의 **라이브러리 파일** |
| `export` (익스포트) | "이 이름은 다른 파일에서 가져가도 돼요" — **내보내기**. Figma의 Publish |
| `import` (임포트) | 다른 파일이 내보낸 것을 **가져오기** |
| `export default` | 파일의 **대표** 하나를 내보내기. 가져올 때 중괄호 없이 |
| JSON (제이슨) | 데이터를 주고받는 **글자 형식**. JS 객체와 비슷하게 생겼지만 규칙이 더 엄격하다 |
| `fetch` (페치) | "이 주소의 파일(데이터)을 가져와 줘"라고 브라우저에 부탁하는 함수 |
| 비동기 (Asynchronous) | 결과를 **기다리는 동안 다른 일을 먼저 하는** 방식. 카페 주문 후 진동벨을 받고 자리에 앉는 것 |
| Promise (프로미스) | "나중에 결과를 줄게"라는 **약속(진동벨)**. `fetch`가 바로 돌려주는 것 |
| `async` / `await` (어싱크/어웨이트) | `await` = "결과가 올 때까지 여기서 기다려". `await`는 `async`가 붙은 함수 안에서만 쓴다 |
| 응답 (Response) | 서버(여기선 Live Server)가 돌려준 결과 꾸러미. 성공 여부(`ok`), 상태 코드(`status`), 내용이 들어 있다 |
| 상태 코드 (Status code) | 응답 결과 번호. `200` = 성공, `404` = "그런 파일 없어요" |
| `try...catch` (트라이 캐치) | "일단 해 보고(try), 오류가 나면 여기로 받아서(catch) 처리해" |
| `throw` (스로) | 오류를 일부러 **던지기**. 던지면 바로 `catch`로 건너뛴다 |
| CORS (코스) | 브라우저의 보안 규칙. "다른 출처의 파일은 허락 없이 못 가져가요". `file://`로 열면 이 규칙에 걸린다 |
| 서버 (Server) | 파일을 `http://` 주소로 **나눠 주는** 프로그램. Live Server가 내 컴퓨터에서 작은 서버를 켜 준다 |

---

## 준비하기

> ⏱ [첫날 1교시] 강사 설명 총 3분 · 훈련생 실습 총 7분 (합계 10분)

1. `js-day07` 폴더를 만들고 VS Code로 엽니다 (**File → Open Folder…**).
2. 강의 자료 `day07-modules-fetch/examples/`에서 **`style.css`, `products.json` 두 파일과 `images` 폴더를 복사**해 붙여 넣습니다. (`style.css`는 Day 05와 같은 상품 앱 디자인이에요. `images`는 상품 사진 8장이에요.)
3. 새 파일 `index.html`, `main.js`, `utils.js`, `card.js`를 만듭니다.

```
js-day07/
├─ index.html     ← 직접 침
├─ main.js        ← 직접 침 (가져와서 쓰는 쪽)
├─ utils.js       ← 직접 침 (작은 도구 내보내기)
├─ card.js        ← 직접 침 (카드 함수 내보내기)
├─ style.css      ← 복사
├─ products.json  ← 복사 (오늘 불러올 데이터)
└─ images/        ← 폴더째 복사 (상품 사진 8장)
```

> 📁 `products.json`의 `"image": "images/shirt.jpg"`는 Day 05처럼 **`index.html` 위치 기준** 상대 경로예요(`products.json` 위치 기준이 아니에요). `images` 폴더는 `index.html` 바로 옆에 두세요.

---

> 🔴 여기부터 실습 과제까지 **따라 치기는 AI 없이** · 막히면 🟡 "정답 말고 **힌트만** 줘"

## 1. 모듈 — export와 import

> ⏱ [첫날 1~3교시] 강사 설명 총 21분 · 훈련생 실습 총 69분 (합계 90분)

### 개념 이해

⏱ 강사 설명 7분

Day 05에서는 `data.js`와 `main.js`를 `<script>` 두 줄로 연결했죠. 일반 `<script>`는 **모든 파일이 이름 공간 하나를 같이 써서**, 파일이 많아지면 이름이 겹치는 사고가 나요. 무엇이 어디서 왔는지도 알기 어렵고요.

모듈은 Figma 라이브러리처럼 동작해요.

| Figma 라이브러리 | JS 모듈 |
|---|---|
| 컴포넌트를 **Publish** 해야 다른 파일에서 보인다 | `export`를 붙인 이름만 다른 파일에서 보인다 |
| 다른 파일에서 **Assets 패널로 가져와** 쓴다 | `import { 이름 } from './파일.js'` |
| 라이브러리 안의 나머지는 밖에서 안 보인다 | 모듈 안 변수는 **그 파일 안에서만** 보인다 |

모듈을 쓰려면 `<script>`에 **`type="module"`** 을 붙여요. 모듈 스크립트는 HTML을 다 읽은 **뒤에** 실행되도록 브라우저가 알아서 미뤄 줘요(MDN: 모듈은 기본으로 defer).

### ✍️ 따라 치기 — Step 1. 페이지 뼈대 만들기

⏱ 훈련생 실습 19분

`index.html`에 직접 칩니다.

```html
<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <title>JS Day 07 — 모듈과 fetch</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <header class="header">
    <h1>SHOP</h1>
  </header>
```

`</header>` 바로 아래에 이어서:

```html
  <p class="result-count">불러오는 중...</p>
  <ul class="product-list"></ul>

  <script type="module" src="main.js"></script>
</body>
</html>
```

| 코드 | 뜻 |
|---|---|
| `type="module"` | "이 파일은 모듈이에요" → 안에서 `import`/`export`를 쓸 수 있어요 |
| 스크립트는 `main.js` **하나만** | `utils.js`, `card.js`는 `main.js`가 `import`로 불러와요. HTML에 따로 안 적어요 |

### ✍️ 따라 치기 — Step 2. export로 내보내기

⏱ 훈련생 실습 8분

`utils.js`에 칩니다. `formatPrice`는 Day 03에서 만든 그 함수예요.

```js
export const shopName = 'MY SHOP';

export const formatPrice = (price) => `${price.toLocaleString('ko-KR')}원`;
```

| 코드 | 뜻 |
|---|---|
| `export const ...` | 만들면서 바로 내보내기. 이름이 있는 내보내기라서 **이름 있는 export(named export)** 라고 불러요 |

### ✍️ 따라 치기 — Step 3. import로 가져오기

⏱ 훈련생 실습 9분

`main.js`에 칩니다. **`import`는 파일 맨 위에** 써요.

```js
import { shopName, formatPrice } from './utils.js';

console.log(shopName);
console.log(formatPrice(39000));
document.querySelector('h1').textContent = shopName;
```

### 🔍 결과 확인

⏱ 훈련생 실습 3분

`index.html`을 **Open with Live Server**로 엽니다.
- 콘솔: `MY SHOP`, `39,000원`
- 화면: 제목이 `SHOP` → **MY SHOP**
- 주소창은 `http://127.0.0.1:숫자/index.html`처럼 **`http://`** 로 시작해요. (이게 2절의 핵심!)

### 한 줄씩 뜯어보기

⏱ 강사 설명 5분

| 코드 | 뜻 |
|---|---|
| `import { shopName, formatPrice }` | 중괄호 안에 **내보낸 이름 그대로** 적기 |
| `from './utils.js'` | 어느 파일에서? `./`는 "지금 파일과 같은 폴더", **`.js`까지** 다 써요 |

### 💥 일부러 틀려 보기 ①

⏱ 훈련생 실습 4분

Step 3의 `'./utils.js'`를 `'./utils'`(`.js` 없이)로 고치고 저장해 보세요.
- 콘솔에 `.../utils` 주소와 함께 **`404 (Not Found)`** 가 빨갛게 나와요. 브라우저는 `utils`라는 **정확한 이름의 파일**을 찾는데, 그런 파일이 없거든요.
- 제목도 `SHOP` 그대로예요. 가져오기에 실패하면 `main.js`가 **아예 실행되지 않아요.**

다시 `'./utils.js'`로 고쳐 두세요. (React 단원에서는 도구(Vite)가 `.js`를 대신 찾아 줘서 생략하기도 하지만, 브라우저에서 바로 쓸 때는 꼭 써요.)

### 💥 일부러 틀려 보기 ②

⏱ 훈련생 실습 4분

`index.html`의 `type="module"`을 지우고 `<script src="main.js"></script>`로 저장해 보세요.

```
Uncaught SyntaxError: Cannot use import statement outside a module
```
"모듈이 아닌 곳에서는 import를 쓸 수 없어요." SyntaxError라서 `main.js` 전체가 실행되지 않아요. 다시 `type="module"`을 붙여 두세요.

### ✍️ 따라 치기 — Step 4. export default로 카드 함수 내보내기

⏱ 훈련생 실습 15분

Day 05에서 만든 카드 함수를 `card.js`로 옮겨요. 함수 본문은 Day 05 Step 9~11과 **똑같아요.** (Day 05에서 직접 쳐 봤으니, 이번만은 여러분의 Day 05 `main.js`에서 함수 부분을 복사해 와도 괜찮아요. 단, `const formatPrice = ...` 줄은 빼고요.)

> ⚠️ 아래 코드 블록은 **그대로 치지 말고 모양만 보세요.** `// ... Day 05 Step 9~11의 나머지 내용 그대로 ...` 줄 자리에는 Day 05 함수 본문(이미지 → 상품 정보 → 좋아요 버튼 만드는 줄들)이 **실제로 들어가야** 해요. 바뀌는 건 ① 맨 위 `import` 줄 추가 ② `function` 앞에 `export default ` 추가, 두 가지뿐이에요. 전체 모습은 `examples/card.js`와 비교하세요. Day 05 파일이 없거나 다르게 쳤다면, 이 회차 `examples/card.js` 에서 `createProductCard` 함수를 복사해 써도 돼요(맨 위 `import` 줄과 `export default` 는 이미 들어 있어요).

```js
import { formatPrice } from './utils.js';

export default function createProductCard(product) {
  const card = document.createElement('li');
  card.classList.add('product-card');
  // ... Day 05 Step 9~11의 나머지 내용 그대로 ...
  card.append(image, info, likeButton);
  return card;
}
```

그리고 `main.js` **맨 위**, Step 3의 `import` 줄 **바로 아래**에 한 줄 추가합니다.

```js
import { shopName, formatPrice } from './utils.js';
import createProductCard from './card.js'; // ← 새로 추가
```

### 🔍 결과 확인

⏱ 훈련생 실습 3분

화면은 아직 그대로예요(아직 카드 함수를 부르지 않았으니까요). **콘솔에 빨간 오류만 없으면** 성공이에요.
- `card.js`에 `const image = ...`, `const info = ...`, `const likeButton = ...`을 만드는 줄이 **모두** 있는지 확인하세요. 하나라도 빠지면 Step 8에서 카드를 만들 때 `image is not defined` 같은 오류가 나요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 9분

| 코드 | 뜻 |
|---|---|
| `import { formatPrice } from './utils.js'` (card.js 안) | 모듈끼리도 서로 가져다 써요. `card.js`도 가격 모양이 필요하니까 |
| `export default function ...` | 이 파일의 **대표** 하나 내보내기. 한 파일에 default는 **하나만** |
| `import createProductCard from './card.js'` | default를 가져올 때는 **중괄호 없이** |

| 비교 | 이름 있는 export | export default |
|---|---|---|
| 내보내기 | `export const formatPrice = ...` | `export default function createProductCard...` |
| 가져오기 | `import { formatPrice } from ...` (중괄호, 이름 그대로) | `import createProductCard from ...` (중괄호 없음) |
| 한 파일에 | 여러 개 가능 | 하나만 |

> 💡 React에서는 `export default function App() { ... }` 같은 줄을 **매일** 보게 돼요. 오늘 이 차이를 꼭 기억해 두세요.

### 🔧 바꿔보기

⏱ 훈련생 실습 4분

- `utils.js`(Step 2)의 `export const shopName = 'MY SHOP';`에서 `'MY SHOP'`을 `'MINJI SHOP'`으로 고치고 저장해 보세요. `main.js`는 그대로인데 제목과 콘솔이 `MINJI SHOP`으로 바뀌어요. 가져다 쓰는 쪽은 **원본 한 곳만** 고치면 돼요(Figma 라이브러리 수정 → 모든 파일에 반영). 확인 후 `'MY SHOP'`으로 돌려 두세요.

---

## 2. 왜 Live Server가 꼭 필요할까? — 더블클릭(file://)으로 열어 보기

> ⏱ [첫날 3교시] 강사 설명 총 12분 · 훈련생 실습 총 5분 (합계 17분)

### 💥 일부러 틀려 보기 — 파일 더블클릭으로 열기

⏱ 훈련생 실습 5분

Windows 탐색기(Mac은 Finder)에서 `js-day07` 폴더의 `index.html`을 **더블클릭**해 열어 보세요. 주소창이 `file:///C:/Users/.../index.html`처럼 **`file://`** 로 시작해요.
- 화면: 제목이 `SHOP` 그대로, `불러오는 중...`에서 멈춰요.
- 콘솔(F12):

```
Access to script at 'file:///C:/Users/.../js-day07/main.js' from origin 'null' has been blocked by CORS policy:
Cross origin requests are only supported for protocol schemes: chrome, chrome-extension, ..., data, http, https, ...
```

(뒤쪽 목록은 Chrome 버전에 따라 조금 달라요.)

### 개념 이해 — 오류 메시지 읽기

⏱ 강사 설명 8분

| 조각 | 뜻 |
|---|---|
| `Access to script at 'file:///.../main.js'` | `main.js` 모듈을 가져오려다가 |
| `from origin 'null'` | `file://`로 연 페이지는 "출처(origin)"가 없어요 → `null` |
| `blocked by CORS policy` | 브라우저 보안 규칙(CORS)에 막혔어요 |
| `only supported for protocol schemes: ... http, https ...` | 이런 가져오기는 **`http://`나 `https://` 주소에서만** 돼요 |

정리하면: **모듈(`type="module"`)과 `fetch`는 `http://` 주소로 열린 페이지에서만** 파일을 가져올 수 있어요. 내 컴퓨터의 아무 파일이나 웹 페이지가 마음대로 읽어 가지 못하게 막는 보안 장치예요.

`fetch`도 같은 규칙으로 막혀요. (지금 페이지는 모듈부터 막혀서 `fetch`까지 가지도 못하니, 아래는 **읽기만** 하세요.) 모듈이 아닌 일반 스크립트로 `file://` 페이지에서 `fetch('./products.json')`을 부르면, 콘솔에 `Access to fetch at 'file:///...' ... blocked by CORS policy` 같은 CORS 오류와 `TypeError: Failed to fetch`가 나와요. 문구는 브라우저·버전에 따라 조금 달라요.

### 해결: Live Server

⏱ 강사 설명 4분

Live Server는 내 컴퓨터에 **작은 웹 서버**를 켜서 폴더 안 파일을 `http://127.0.0.1:숫자/...` 주소로 나눠 줘요. 그래서 진짜 웹사이트처럼 모듈과 `fetch`가 동작해요.
- 켜기: HTML 파일에서 마우스 오른쪽 → **Open with Live Server**, 또는 VS Code 아래 상태 표시줄의 **Go Live**
- 끄기: 상태 표시줄의 같은 자리(켜져 있으면 포트 번호가 보여요)를 한 번 더 누르면 꺼져요. (공식 안내: Go Live 버튼으로 켜고 끄기)

확인했으면 더블클릭으로 연 탭은 닫고, 다시 **Live Server**로 연 탭에서 계속해요.

---

## 3. JSON — 데이터를 주고받는 글자 형식

> ⏱ [첫날 3~4교시] 강사 설명 총 12분 · 훈련생 실습 총 19분 (합계 31분)

### 개념 이해

⏱ 강사 설명 7분

`products.json`을 열어 보세요. Day 05 `data.js`의 배열과 거의 똑같이 생겼죠? 하지만 JSON은 **JS 코드가 아니라 "글자(문자열)"** 예요. 서버와 브라우저가 데이터를 주고받을 때 쓰는 **약속된 글자 모양**이에요. Figma에서 디자인 토큰을 JSON으로 내보내는 플러그인을 본 적 있다면, 바로 그 형식이에요.

| 규칙 | JS 객체 (`data.js`) | JSON (`products.json`) |
|---|---|---|
| 속성 이름 | `name:` (따옴표 없어도 됨) | `"name":` (**큰따옴표 필수**) |
| 문자열 | `'린넨 셔츠'` 또는 `"린넨 셔츠"` | `"린넨 셔츠"` (**큰따옴표만**) |
| 마지막 항목 뒤 쉼표 | 있어도 됨 | **금지** |
| 주석 `//` | 가능 | **금지** |
| 들어갈 수 있는 값 | 무엇이든 (함수도) | 문자열, 숫자, `true`/`false`, `null`, 배열, 객체만 |

### ✍️ 따라 치기 — Step 5. JSON 살펴보기

⏱ 훈련생 실습 8분

`main.js` 맨 아래에 이어서 칩니다.

```js
const jsonText = '{ "name": "린넨 셔츠", "price": 39000 }';
const parsedItem = JSON.parse(jsonText);
console.log(parsedItem.name, parsedItem.price);
console.log(JSON.stringify(parsedItem));
```

### 🤔 예상해 보기

⏱ 훈련생 실습 3분

`jsonText.name`이라고 쓰면 무엇이 나올까요? (힌트: `jsonText`는 객체가 아니라 작은따옴표로 감싼 **문자열**이에요.)

### 🔍 결과 확인

⏱ 훈련생 실습 3분

```
린넨 셔츠 39000
{"name":"린넨 셔츠","price":39000}
```
예상해 보기 정답: `undefined`. 글자(문자열)에는 `name`이라는 속성이 없어요. `JSON.parse`로 **객체로 바꿔야** `.name`을 꺼낼 수 있어요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 5분

| 코드 | 뜻 |
|---|---|
| `JSON.parse(글자)` | JSON 글자 → JS 객체/배열 (읽기) |
| `JSON.stringify(객체)` | JS 객체/배열 → JSON 글자 (보내기·저장용) |

### 🔧 바꿔보기

⏱ 훈련생 실습 5분

- Step 5의 `jsonText` 줄에서 `39000`을 `49000`으로 고치면? → `린넨 셔츠 49000`, `{"name":"린넨 셔츠","price":49000}`
- 같은 줄의 `"price"`에서 큰따옴표를 지워 `price`로 고치면? → `Uncaught SyntaxError: Expected double-quoted property name in JSON ...` (JS 객체에서는 되던 모양이 JSON에서는 안 돼요!). `JSON.parse`가 실행되다 난 오류라 **그 아래 줄만** 멈춰요. 확인 후 되돌려 두세요.

---

## 4. fetch와 Promise — "나중에 줄게"

> ⏱ [첫날 4교시] 강사 설명 총 6분 · 훈련생 실습 총 10분 (합계 16분)

### 개념 이해

⏱ 강사 설명 6분

카페에서 주문하면 커피 대신 **진동벨**을 먼저 받죠. 커피가 나올 때까지 계산대 앞에 서 있지 않고, 자리에 앉아 다른 일을 해요. 벨이 울리면 그때 받으러 가요.

| 카페 | JS |
|---|---|
| 주문하기 | `fetch('./products.json')` |
| 진동벨 받기 (아직 커피 없음) | **Promise** 를 바로 돌려받음 |
| 기다리는 동안 다른 일 | 브라우저는 다른 코드를 계속 실행 |
| 벨이 울리면 커피 받기 | `await` — 결과(응답)가 오면 꺼내기 |

파일이나 서버에서 데이터를 받는 건 **시간이 걸리는 일**이라, `fetch`는 데이터를 바로 주지 못하고 진동벨(Promise)부터 줘요.

### ✍️ 따라 치기 — Step 6. fetch가 돌려주는 Promise 보기

⏱ 훈련생 실습 7분

`main.js` 맨 아래에 이어서 칩니다.

```js
const promise = fetch('./products.json');
console.log(promise);
```

### 🔍 결과 확인

⏱ 훈련생 실습 3분

콘솔에 상품 데이터가 아니라 `Promise {<pending>}` 같은 것이 나와요. `pending`(펜딩) = "아직 기다리는 중". 데이터가 아니라 **진동벨**을 받은 거예요. 그럼 진동벨이 울릴 때까지 기다리는 법을 배워 봐요.

---

## 5. async / await — 기다렸다가 받기

> ⏱ [첫날 4교시] 강사 설명 총 9분 · 훈련생 실습 총 19분 (합계 28분)

### ✍️ 따라 치기 — Step 7. async/await로 데이터 받기

⏱ 훈련생 실습 12분

`main.js` 맨 아래에 이어서 칩니다. 먼저 화면 요소 찾기:

```js
const productList = document.querySelector('.product-list');
const countText = document.querySelector('.result-count');
```

바로 아래에 이어서:

```js
async function loadProducts() {
  const response = await fetch('./products.json');
  const products = await response.json();
  console.log(products);
}

loadProducts();
```

### 🔍 결과 확인

⏱ 훈련생 실습 3분

콘솔에 `(8) [{…}, {…}, …]` 처럼 **상품 8개짜리 배열**이 나와요. 펼쳐 보면 `products.json`의 내용 그대로예요. 진짜 데이터를 받았어요!

### 한 줄씩 뜯어보기

⏱ 강사 설명 6분

| 코드 | 뜻 |
|---|---|
| `async function loadProducts()` | 안에서 `await`를 쓸 함수라는 표시 |
| `await fetch('./products.json')` | 진동벨이 울릴 때까지 기다렸다가 **응답(Response)** 받기 |
| `await response.json()` | 응답 안의 JSON 글자를 **JS 배열로 바꾸기**. 이것도 시간이 걸려서 `await` |
| `loadProducts();` | 함수를 만들기만 하면 실행이 안 돼요. 꼭 **불러야** 해요 |

### 💡 왜 `await`가 두 번일까?

⏱ 강사 설명 3분

`fetch`는 "응답이 왔다"(머리말: 성공 여부, 상태 코드)까지만 기다려 줘요. 내용물(본문)을 다 읽고 배열로 바꾸는 건 `response.json()`이 따로 해요. 그래서 둘 다 기다려요.

> 📌 `fetch(...).then(...)` 처럼 `.then`을 쓰는 코드도 인터넷에서 자주 보여요. 같은 일을 하는 옛날 방식이에요. 이 수업은 읽기 쉬운 `async`/`await`를 씁니다.

### 💥 일부러 틀려 보기

⏱ 훈련생 실습 4분

Step 7 함수 안의 `await response.json()`에서 `await`를 지우고 저장해 보세요. 콘솔에 배열 대신 `Promise {<pending>}`(또는 `Promise {<fulfilled>: Array(8)}`)가 나와요. 진동벨을 받기만 하고 안 기다린 거예요. 다시 `await`를 붙여 두세요.

---

## 6. 받은 데이터로 카드 그리기

> ⏱ [둘째 날 1교시] 훈련생 실습 16분

### ✍️ 따라 치기 — Step 8. 받은 데이터로 카드 그리기

⏱ 훈련생 실습 8분

**`loadProducts` 함수 안**, `console.log(products);` 줄 **아래**에 칩니다. (Day 05 Step 12와 같은 방법이에요.)

```js
  const cards = products.map((product) => createProductCard(product));
  productList.append(...cards);
  countText.textContent = `${products.length}개 상품`;
```

### 🔍 결과 확인

⏱ 훈련생 실습 3분

Day 05와 똑같은 **카드 8장**과 `8개 상품`이 보여요. 다른 점은 데이터가 **`products.json` 파일에서** 왔다는 거예요. (사진 자리에 상품 이름 글자만 보이면 `images` 폴더가 `index.html` 바로 옆에 있는지 확인하세요.)

### 🔧 바꿔보기

⏱ 훈련생 실습 5분

- `products.json`의 첫 상품 `"price": 39000`을 `"price": 35000`으로 고치고 저장해 보세요. JS는 한 줄도 안 고쳤는데 첫 카드가 `35,000원`이 돼요. (확인 후 39000으로 돌려 두세요.) 실제 서비스도 이렇게 **데이터만 바뀌고 화면은 따라와요.**
- 🤔 예상해 보기: `products.json` 맨 끝 상품 `}` 뒤에 쉼표를 하나 붙이면 어떻게 될까요? → 다음 절에서 확인해요.

---

## 7. try...catch — 실패에 대비하기

> ⏱ [둘째 날 1~2교시] 강사 설명 총 17분 · 훈련생 실습 총 31분 (합계 48분)

### 개념 이해

⏱ 강사 설명 4분

네트워크는 실패할 수 있어요. 파일 이름이 틀리거나, JSON 모양이 깨지거나, 인터넷이 끊기거나. 실패했는데 화면이 `불러오는 중...`에서 영원히 멈춰 있으면 사용자는 답답하죠. 디자인할 때 **에러 상태 화면**도 그리는 것처럼, 코드도 실패했을 때를 준비해요.

```js
try {
  // 일단 해 보기
} catch (error) {
  // 위에서 오류가 나면 바로 여기로 건너뜀. error 에 무슨 오류인지 들어 있음
}
```

**주의할 점:** `fetch`는 파일이 없어서 `404`가 와도 **실패로 치지 않아요.** "응답은 잘 받았어요, 내용이 404일 뿐"이라는 입장이에요(MDN 문서에 명시). 그래서 `response.ok`(성공이면 `true`)를 **직접 확인**해야 해요.

### ✍️ 따라 치기 — Step 9. try...catch로 실패 대비하기

⏱ 훈련생 실습 19분

`loadProducts` 함수를 세 군데 고칩니다.
1. `async function loadProducts() {` **바로 아래**에 `try {` 추가
2. `const response = await fetch(...)` 줄 **아래**에 `if (!response.ok) { ... }` 추가
3. 함수의 마지막 `}` **바로 위**에 `} catch (error) { ... }` 추가

고친 함수 전체는 이래요. (`// ←` 표시가 새로 친 줄, 나머지는 원래 있던 줄을 한 칸씩 더 들여쓴 것)

```js
async function loadProducts() {
  try {                                                   // ←
    const response = await fetch('./products.json');
    if (!response.ok) {                                   // ←
      throw new Error(`파일을 불러오지 못했어요 (상태 코드 ${response.status})`); // ←
    }                                                     // ←
    const products = await response.json();
    console.log(products);

    const cards = products.map((product) => createProductCard(product));
    productList.append(...cards);
    countText.textContent = `${products.length}개 상품`;
  } catch (error) {                                       // ←
    console.error(error);                                 // ←
    countText.textContent = '상품을 불러오지 못했어요. 잠시 후 다시 시도해 주세요.'; // ←
  }                                                       // ←
}
```

### 🔍 결과 확인

⏱ 훈련생 실습 3분

그대로 저장하면 아무 변화 없이 카드 8장이 보여요. 성공하면 `catch`는 실행되지 않으니까요. 이제 일부러 실패시켜 봐요.

### 💥 일부러 틀려 보기 ① — 없는 파일

⏱ 훈련생 실습 5분

Step 9의 `fetch('./products.json')`을 `fetch('./product.json')`(s 빠짐)으로 고치고 저장하세요.
- 화면: `상품을 불러오지 못했어요. 잠시 후 다시 시도해 주세요.`
- 콘솔: `.../product.json` `404 (Not Found)` 그리고 `Error: 파일을 불러오지 못했어요 (상태 코드 404)` (우리가 `throw`한 오류)

> `if (!response.ok)` 확인이 없으면? 404 응답에는 JSON 대신 "파일 없음" 안내 HTML이 들어 있어서, `response.json()`에서 `SyntaxError: Unexpected token '<', "<!DOCTYPE "... is not valid JSON` 같은 알쏭달쏭한 오류가 나요. `ok`를 먼저 확인하면 **원인이 분명한** 오류 메시지를 볼 수 있어요.

다시 `'./products.json'`으로 고쳐 두세요.

### 💥 일부러 틀려 보기 ② — 깨진 JSON

⏱ 훈련생 실습 4분

`products.json` 맨 끝 상품의 `"liked": false }` 뒤에 쉼표를 붙여 `"liked": false },`로 저장하세요(그 아래 줄은 `]`).
- 화면: `상품을 불러오지 못했어요...`
- 콘솔: `SyntaxError: Unexpected token ']', ..."false },` ... `is not valid JSON` — "]가 나올 자리가 아니에요, 올바른 JSON이 아니에요"

JS 배열에서는 괜찮던 마지막 쉼표가 JSON에서는 오류예요. 쉼표를 지워 두세요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 8분

| 코드 | 뜻 |
|---|---|
| `response.ok` | 상태 코드가 200번대(성공)면 `true` |
| `!response.ok` | "성공이 **아니면**" (`!`는 Day 02의 '아니다') |
| `response.status` | 상태 코드 숫자 (`404` 등) |
| `new Error('메시지')` | 오류 **하나를 새로 만들기**. 괄호 안 글자가 오류 메시지가 돼요(콘솔에 `Error: 메시지`로 보여요) |
| `throw new Error('...')` | 만든 오류를 **던지기** → 아래 줄은 건너뛰고 바로 `catch`로 |
| `catch (error)` | 던져진(또는 저절로 난) 오류를 `error`라는 이름으로 받기 |
| `console.error(error)` | 콘솔에 **오류 모양(빨간색)** 으로 찍기. 개발자가 원인을 보는 용도 |
| `countText.textContent = '...'` | 사용자에게는 **이해할 수 있는 말**로 알려 주기 |

### 💡 왜 이렇게 쓸까?

⏱ 강사 설명 5분

`catch`에서 두 사람을 챙겨요. **개발자**에게는 정확한 오류(`console.error`), **사용자**에게는 친절한 안내(화면 문구). 디자인의 **Empty / Error 상태**를 코드로 만든 거예요.

> ⚠️ `try` 안의 **어느 줄에서든** 오류가 나면 `catch`로 가요. 그래서 `productList`를 `productLst`로 잘못 쓰는 것 같은 **내 코드 오타**도 화면에는 똑같이 `상품을 불러오지 못했어요...`로 보여요. 이 문구가 보이면 파일 이름만 의심하지 말고, 콘솔에 `console.error`가 찍은 **진짜 오류 이름과 줄 번호**(예: `ReferenceError: productLst is not defined ... main.js:33`)를 꼭 읽으세요.

> 📌 모듈 안의 변수는 그 파일 안에서만 보여요. 그래서 콘솔 입력줄에 `products`를 쳐 보면 `Uncaught ReferenceError: products is not defined`가 나와요. 데이터를 보고 싶으면 코드에서 `console.log`로 찍으세요.

---

## 실습 과제

> ⏱ [둘째 날 2~4교시] 훈련생 실습 120분

### 기본 과제 — 상품 이름표 불러오기

⏱ 훈련생 실습 76분

> 🔴 **AI 없이** 해요 · 막히면 🟡 "정답 말고 **힌트만** 줘"

강의 자료 `exercises/` 폴더를 VS Code로 열고, **`index.html`을 Live Server로** 엽니다. `utils.js`와 `exercise.js`의 **TODO**를 번호 순서대로 채우세요. (`products.json`, `style.css`는 이미 있어요.)
`// TODO` 줄은 지우지 말고 **그 아래 빈 줄에** 코드를 치세요.

`exercise.js`에는 `loadProducts` 함수의 `try { } catch (error) { }` 뼈대와 맨 끝 `loadProducts();`가 미리 들어 있어요. TODO 3·5·6은 `try` 안에, TODO 4는 `fetch` 줄 아래 한 줄(①) + `catch` 안(②)에 써요.

할 일 요약:
1. (`utils.js`) `formatPrice`를 내보내기(`export`)
2. (`exercise.js`) `formatPrice` 가져오기(`import`)
3. `async` 함수 `loadProducts`로 `products.json`을 받아 콘솔에 출력
4. `try...catch`와 `response.ok` 확인으로 실패 대비 (실패 시 `불러오지 못했어요.`)
5. `총 8개 상품을 불러왔어요` 표시
6. 상품마다 `<li>`로 `린넨 셔츠 — 39,000원` 그리기

### 도전 과제 — 공지사항 불러오기

⏱ 훈련생 실습 24분

> 🟢 **AI 써도 돼요** — 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 해요

`exercises/challenge.html`을 Live Server로 열고 `exercises/challenge.js`에 직접 설계해 보세요. (힌트만 있어요!)
- `notices.json` 파일을 **직접 만들기** (공지 3개, JSON 규칙 지키기)
- 불러와서 `[2026-11-14] 겨울 신상품 입고`처럼 목록 그리기
- 불러오는 동안 `불러오는 중...`, 다 불러오면 숨기기
- 실패하면 안내 문구 + **다시 시도** 버튼, 누르면 다시 불러오기

정답은 `solutions/` 폴더에 있어요. **먼저 스스로 끝까지 해 본 다음** 비교하세요.

### 🤖 AI 실무 — fetch 오류 처리 리뷰

⏱ 훈련생 실습 20분

> 🟢 **AI 써요** — 이 회차의 🔴 과제(따라 치기·기본 과제)를 **AI 없이** 끝낸 뒤에 해요. 일하는 순서는 [AI 실무 7단계](../../docs/AI-실무-설계.md#ai-실무-7단계) 그대로예요. [로드맵](../../docs/AI-실무-설계.md#2-여섯-단계-로드맵)에서는 **2단계 · AI와 짝 디버깅** 이에요.

| 도구 | AI 역할 | 오늘 익히는 실무 기술 |
|---|---|---|
| Claude · ChatGPT · Gemini 중 하나 (무료 플랜 가능) | 리뷰어 | 실패 상황까지 **테스트**하기 |

1. **맥락 주기**: fetch 코드를 붙여요.
2. **요청(사양)**: 아래를 붙여 넣고 `[ ]` 를 내 내용으로 채워요.

```text
이 fetch 코드가 ① 주소 오타(404) ② 네트워크 끊김 ③ JSON이 아닌 응답일 때 어떻게 되는지 표로 알려 줘.
[코드]
```

3. **검증**: 세 상황을 **직접 만들어**(주소 바꾸기, Network 탭 Offline) 화면과 콘솔을 확인해요.
4. **기록**: AI 사용 기록 3칸(맡긴 것 / 내가 고친 것 / 한 줄씩 설명할 수 있나?)을 채워요.

---

## 자주 나는 오류

> ⏱ [둘째 날 4교시] 강사 설명 8분

| 증상 (콘솔 메시지) | 원인 | 해결 |
|---|---|---|
| `Access to script at 'file:///...' from origin 'null' has been blocked by CORS policy` | HTML을 **더블클릭**(file://)으로 엶 | **Open with Live Server**로 열기 |
| `Access to fetch at 'file:///...' ... CORS ...` 같은 오류 / `TypeError: Failed to fetch` (일반 스크립트에서 fetch할 때) | 위와 같음 (fetch도 file://에서 막힘) | Live Server |
| `Uncaught SyntaxError: Cannot use import statement outside a module` (**다른 출력도 전부 사라짐**) | `<script>`에 `type="module"`이 없음 | `<script type="module" src="main.js">` |
| `.../utils` `404 (Not Found)`, 화면이 하나도 안 바뀜 | `import` 경로에 `.js`를 빼먹었거나 파일 이름 오타 | `'./utils.js'` 처럼 정확히 |
| `Uncaught SyntaxError: The requested module './utils.js' does not provide an export named 'formatPrise'` | 가져오는 이름이 내보낸 이름과 다르거나, `export`를 안 붙임 | 이름 철자 맞추기, `export` 확인 |
| 콘솔에 배열 대신 `Promise {<pending>}` | `await`를 빼먹음 | `await fetch(...)`, `await response.json()` |
| `Uncaught SyntaxError: Unexpected reserved word` (**다른 출력도 전부 사라짐**) | `async`가 없는 함수 안에서 `await` 사용 (모듈에서는 이렇게 나와요) | 함수 앞에 `async` |
| `.../product.json` `404 (Not Found)` + 우리가 던진 `Error: ...404` | `fetch` 주소의 파일 이름 오타 | 파일 이름 확인 |
| `GET .../images/shirt.jpg 404 (Not Found)` (카드는 나오는데 사진 자리에 상품 이름 글자만 보임) | `images` 폴더를 안 복사했거나 `index.html`과 다른 폴더에 둠, 또는 이름 철자가 다름 | `images` 폴더를 `index.html` 바로 옆에, 이름은 `images` 그대로 |
| `SyntaxError: Unexpected token '<', "<!DOCTYPE "... is not valid JSON` | 404 안내 HTML을 JSON으로 읽으려 함 (`ok` 확인 없음) | `if (!response.ok)` 먼저 확인 |
| `SyntaxError: Expected double-quoted property name in JSON ...` / `Unexpected token ']' ... is not valid JSON` | JSON 규칙 위반 (작은따옴표, 마지막 쉼표 등) | 큰따옴표, 마지막 쉼표 지우기 |
| `SyntaxError: Expected ',' or ']' after array element in JSON at position ...` | JSON 배열에서 항목 사이 **쉼표를 빼먹음** (`} {`) | 항목 사이에 `,` |
| 화면에 `불러오지 못했어요`인데 파일 이름은 맞음 | `try` 안 다른 줄의 오타(예: `ReferenceError`)도 `catch`로 감 | 콘솔의 오류 이름·줄 번호 확인 |
| 콘솔에 `products`를 쳤더니 `ReferenceError: products is not defined` | 모듈 안 변수는 밖(콘솔)에서 안 보임 | 코드 안에서 `console.log` |

## 오늘의 체크리스트

> ⏱ [둘째 날 4교시] 훈련생 실습 5분

- [ ] `type="module"`을 붙여 모듈을 연결할 수 있다
- [ ] 이름 있는 export와 default export를 가져오는 법(중괄호 유무)을 구분한다
- [ ] 파일을 더블클릭하면 왜 안 되는지(CORS, file://) 설명할 수 있다
- [ ] JSON과 JS 객체의 차이(큰따옴표, 마지막 쉼표, 주석)를 안다
- [ ] `await fetch` → `response.ok` 확인 → `await response.json()` 순서로 데이터를 받는다
- [ ] `try...catch`로 실패하면 사용자에게 안내 문구를 보여 준다

## 다음 시간 예고

> ⏱ [둘째 날 4교시] 강사 설명 3분

드디어 **종합 실습**이에요! 오늘 불러온 상품 목록에 **검색창**과 **카테고리 버튼**, **좋아요 하트**를 붙여 진짜 쇼핑 앱처럼 만들어요.
핵심은 "**상태(데이터)를 바꾸고 → `render()` 함수로 화면을 다시 그린다**"는 구조예요. 이 구조는 나중에 React를 배울 때 그대로 다시 만나게 됩니다.
