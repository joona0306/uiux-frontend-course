# Day 16. useEffect와 fetch — Day 08 상품 앱을 React로 다시 만들기

> 📅 과정 109~110일차 · [218일 목차](../../README.md)

> 🤖 **AI 사용**: 🔴 따라 치기·실습 과제는 **AI 없이** · 🟡 막히면 "정답 코드 말고 **힌트만** 줘"로 묻기 · 🟢 도전 과제는 AI를 써도 돼요. 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 내 것이에요 ([왜?](../../00-web/w01-start/README.md#ai를-쓰는-규칙))

> ⏱ **수업 시간**(예정): 이 회차는 **이틀**이에요(하루 4교시, 교시마다 수업 50분 + 쉬는 시간 10분). 강사 설명 총 91분 · 훈련생 실습 총 309분 = 수업 400분. 어느 날 몇 교시에 하는지는 절 제목 아래 `[첫날 N교시]` 를 보세요. 늦어져도 괜찮아요 — 기본 과제까지가 목표예요

> Day 08에서는 파일 맨 아래에서 `loadProducts()` 를 불러 데이터를 받아 왔어요. React 컴포넌트는 **다시 그릴 때마다 함수가 처음부터 다시 실행**되니, 거기서 그냥 fetch 하면 끝없이 불러오게 돼요.
> 그래서 "화면에 나타난 **다음에**, **한 번만**" 같은 일을 맡기는 **`useEffect`** 를 배워요.
> 그리고 React 기초의 마무리로, **Day 08 상품 카드 목록 앱을 React로 똑같이** 다시 만들고 두 코드를 나란히 비교합니다.

> ✍️ **오늘의 약속**: 코드는 복사하지 말고 **직접 쳐 보세요.** 오타가 나고 그걸 고치는 과정이 공부입니다.
> 막히면 `examples/` 폴더의 완성본과 **한 줄씩** 비교해 보세요. (`examples/step3-fetch-products/` 처럼 Step 번호별 폴더에 그 단계의 `src` 파일이 들어 있어요.)
> 💾 코드를 여러 조각으로 나눠 칠 때, 조각을 다 치기 전에 저장하면 오류 창이 뜰 수 있어요. 마지막 조각까지 치고 저장하면 사라져요.
> 📘 처음 보는 TypeScript 표기는 [실무 TS 읽기 사전](../../docs/shared/ts-reading.md) 에서 찾아보세요. 오늘은 1절 `<T>`·`Promise<T>`·`null`, 3절 `unknown`·`as`·`?.`·`??` 를 만나요.

## 오늘의 목표

> ⏱ [첫날 1교시] 강사 설명 3분

- [ ] `useEffect` 와 의존성 배열(`[]`, `[값]`)로 "언제 실행할지"를 정할 수 있다.
- [ ] `useEffect` 안에서 `fetch` 로 `public/products.json` 을 불러오고(`useState<Product[]>([])`, `Promise<Product[]>`), 로딩·오류 상태를 화면에 보여 줄 수 있다.
- [ ] Day 08 앱과 같은 화면·클래스 이름으로 React 앱을 완성하고, 두 코드의 차이를 설명할 수 있다.

## 오늘 쓰는 말 (용어 사전)

> ⏱ [첫날 1교시] 강사 설명 5분

| 용어 | 쉬운 뜻 |
|---|---|
| 이펙트 (Effect) | 화면을 그린 **다음에** 하는 "바깥 세상과 맞추기" 일. 데이터 불러오기, 탭 제목 바꾸기 등 |
| `useEffect` (유즈이펙트) | 이펙트를 맡기는 React Hook. `useEffect(할 일, 의존성 배열)` |
| 의존성 배열 (Dependency array) | `useEffect` 두 번째 칸의 `[ ]`. "이 값이 바뀌면 다시 실행해" 목록 |
| 정리 함수 (Cleanup) | 이펙트가 `return` 하는 함수. 다음 실행 전이나 화면에서 사라질 때 React가 불러요 |
| StrictMode (스트릭트 모드) | Day 11 `main.tsx` 의 검사 모드. 개발 중에만 이펙트를 **일부러 한 번 더** 실행해 실수를 찾아요 |
| `fetch` | 주소로 데이터를 요청하는 함수 (Day 07) |
| `response.ok` | 응답이 성공(상태 코드 200~299)인지 참/거짓 (Day 07) |
| `try` / `catch` / `finally` | 시도 / 실패하면 / **성공하든 실패하든 마지막에.** try/catch 는 Day 07, `finally` 는 오늘 처음 나와요 (Step 5) |
| `public` 폴더 | Vite 프로젝트에서 **그대로** 서비스되는 폴더. `public/products.json` → 주소 `/products.json` |
| 로딩 상태 (Loading) | 데이터를 기다리는 중인지 나타내는 state |
| `<T>` 제네릭 (Generic) | 꺾쇠 안에 "안에 들어갈 타입"을 알려 주는 표기. `useState<Product[]>([])` = "빈 배열로 시작하지만 Product 들이 들어갈 상자" |
| `Promise<T>` (프로미스) | "**나중에** T 를 줄게"라는 약속. `async` 함수는 늘 Promise 를 돌려줘요. `Promise<Product[]>` = 나중에 Product 배열이 와요 |
| 타입 이름표는 "약속" | `const data: Product[] = await response.json();` 처럼 붙인 타입은 **검사가 아니라 약속**이에요. 실제 데이터가 다르게 와도 TypeScript 는 모르고 지나가요 |
| `unknown` (언노운) | "무엇인지 모르는 값". `catch (err)` 의 `err` 가 이 타입이라, 확인하기 전에는 `err.message` 처럼 꺼내 쓸 수 없어요 |
| `Product \| null` | "Product **또는** 없음(null)". 쓰기 전에 `if` 나 `&&` 로 **있는지 확인**(좁히기)해야 해요 |

---

## 준비하기

> ⏱ [첫날 1교시] 강사 설명 총 5분 · 훈련생 실습 총 10분 (합계 15분)

오늘 만드는 앱은 내일부터 이어서 쓸 수 있도록 이름을 **`my-shop`** 으로 짓습니다.

1. VS Code로 `react-basic` 폴더를 열고, 어제 개발 서버는 `Ctrl + C` 로 끕니다.
2. 프로젝트를 만들고 켭니다. (`Oxlint`, `No`)

```bash
npm create vite@latest my-shop -- --template react-ts
cd my-shop
npm install
npm run dev
```

3. 공통 파일 준비 — `docs/shared/` 의 기준 파일을 **바꾸지 말고** 그대로 씁니다. (Day 14와 같아요. 다른 점은 `products.json` 을 **`public`** 에 둔다는 것!)
   - `src/App.tsx` 를 열어 내용을 **먼저 전부 지우고 저장** → 그다음 `src/App.css` 삭제 (순서가 바뀌면 App.tsx 가 지워진 App.css 를 찾느라 오류 창이 떠요. App.tsx 를 비운 동안 화면이 하얗게 되는 건 정상이에요. App.tsx 는 Step 1에서 새로 써요)
   - `src/index.css` 는 내용을 모두 지우고 `docs/shared/product-app.css` 내용을 **통째로 복사해 붙여 넣기**
   - `docs/shared/products.json` 을 **`public` 폴더 안에 복사** → `public/products.json`
   - `docs/shared/types.ts` 를 **`src` 폴더 안에 복사** → `src/types.ts` (Day 14에서 쓴 `Category`·`Product` 타입 파일. 이름·칸을 바꾸지 않아요)
   - **상품 사진 8장**: `public` 안에 `images` 폴더를 만들고, `docs/shared/images/` 에서 `shirt.jpg` `knit.jpg` `denim.jpg` `chino.jpg` `sneakers.jpg` `loafer.jpg` `crossbag.jpg` `tote.jpg` 8개를 복사 → `public/images/` (Day 14와 같아요)
   - `src/components` 폴더 만들기
   - `index.html` 의 `<title>my-shop</title>` 을 `<title>MY SHOP</title>` 으로, `lang="en"` 을 `lang="ko"` 로 바꾸기

```
my-shop/
├─ public/
│  ├─ images/           ← 상품 사진 8장 (주소: /images/shirt.jpg 등)
│  └─ products.json     ← fetch 로 불러올 데이터 (주소: /products.json)
├─ src/
│  ├─ components/
│  │  └─ ProductCard.tsx  ← Step 7
│  ├─ App.tsx
│  ├─ index.css         ← docs/shared/product-app.css 내용
│  ├─ main.tsx
│  ├─ types.ts          ← docs/shared/types.ts 그대로 (Category, Product)
│  └─ utils.ts          ← Step 7 (Day 08 의 formatPrice)
├─ index.html
└─ tsconfig.json 등     ← Vite가 만든 TypeScript 설정 (고치지 않아요)
```

4. 주소창에 `http://localhost:5173/products.json` 을 직접 쳐 보세요. 상품 8개의 JSON 글자가 그대로 보이면 준비 끝! (`http://localhost:5173/images/shirt.jpg` 를 치면 셔츠 사진도 보여요.) `public` 안의 파일은 이렇게 **사이트 맨 앞 주소(`/`)** 로 열려요. (vite.dev 공식 문서: public 폴더의 파일은 `/` 경로로 서비스되고, 코드에서도 `/products.json` 처럼 `/` 로 시작하는 주소로 써요.)

---

> 🔴 여기부터 실습 과제까지 **따라 치기는 AI 없이** · 막히면 🟡 "정답 말고 **힌트만** 줘"

## 1. useEffect — 그린 다음에 할 일

> ⏱ [첫날 1~2교시] 강사 설명 총 12분 · 훈련생 실습 총 32분 (합계 44분)

### 개념 이해

⏱ 강사 설명 5분

React 컴포넌트 함수는 **"화면 모양을 계산하는 곳"** 이에요. 그런데 데이터 불러오기, 탭 제목 바꾸기처럼 **React 바깥 세상**과 맞춰야 하는 일도 있죠. 이런 일은 계산 도중이 아니라 **화면을 그린 다음에** 하도록 `useEffect` 에 맡겨요.

```tsx
useEffect(() => {
  // 화면을 그린 "다음에" 실행할 일
}, [의존성]);
```

| 의존성 배열 | 언제 실행? | 비유 |
|---|---|---|
| `[]` (빈 배열) | 화면에 **처음** 나타난 뒤 **한 번** | 가게 문 열 때 한 번 하는 일 |
| `[searchText]` | 처음 한 번 + `searchText` 가 **바뀔 때마다** | 손님이 주문을 바꿀 때마다 하는 일 |
| (아예 안 씀) | **그릴 때마다** 매번 | (거의 안 써요) |

Figma 프로토타입으로 비유하면 **After delay** 트리거예요. 화면(프레임)이 나타난 **다음에** 동작이 실행되죠.

### ✍️ 따라 치기 — Step 1. useEffect 처음 실행해 보기

⏱ 훈련생 실습 12분

`src/App.tsx` 의 내용을 **전부 지우고** 칩니다.

```tsx
import { useEffect } from 'react';

function App() {
  useEffect(() => {
    console.log('App 이 화면에 나타났어요!');
  }, []);
```

**바로 아래에** 칩니다.

```tsx
  return (
    <header className="header">
      <h1>MY SHOP</h1>
    </header>
  );
}

export default App;
```

### 🤔 예상해 보기

⏱ 훈련생 실습 2분

`[]` 는 "처음 한 번"이라고 했죠. **F12 → Console** 에 문장이 몇 번 찍힐까요? 새로고침(F5)하고 확인해 보세요.

### 🔍 결과 확인

⏱ 훈련생 실습 2분

`App 이 화면에 나타났어요!` 가 **두 번** 찍혀요. (같은 줄이 반복되면 콘솔이 앞에 `2` 처럼 횟수로 묶어 보여 주기도 해요.)

### 💡 왜 두 번일까?

⏱ 강사 설명 3분

Day 11에서 본 `main.tsx` 의 `<StrictMode>` 때문이에요. 개발 중(`npm run dev`)에는 React가 이펙트를 **일부러 "실행 → 정리 → 다시 실행"** 해서, 정리를 빠뜨린 실수가 없는지 검사해요. **실제 배포된 사이트에서는 한 번만** 실행돼요. (react.dev 공식 문서 "Synchronizing with Effects" 에 나오는 동작이에요.) 그러니 두 번 실행돼도 문제없게 코드를 짜는 게 좋아요. Step 3의 `ignore` 가 그 방법이에요.

### ✍️ 따라 치기 — Step 2. 의존성 배열로 실행 시점 정하기

⏱ 훈련생 실습 11분

검색창을 만들고, 검색어가 바뀔 때마다 **브라우저 탭 제목**을 바꿔 볼게요.

1. 맨 위 import 를 아래로 바꿉니다. (`useState` 추가)

```tsx
import { useEffect, useState } from 'react';
```

2. `function App() {` **바로 아래에** state 를 만들고, Step 1의 `useEffect` **아래에** 이펙트를 하나 더 칩니다.

```tsx
  const [searchText, setSearchText] = useState('');
```

```tsx
  useEffect(() => {
    document.title = searchText === '' ? 'MY SHOP' : `"${searchText}" 검색 중 — MY SHOP`;
  }, [searchText]);
```

3. `<h1>MY SHOP</h1>` **바로 아래에** 검색창을 칩니다. (Day 15의 제어 컴포넌트)

```tsx
      <input
        className="search"
        type="text"
        placeholder="상품 이름 검색"
        value={searchText}
        onChange={(event) => setSearchText(event.target.value)}
      />
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

검색창에 `셔츠` 를 치면 **브라우저 탭 제목**이 `"셔츠" 검색 중 — MY SHOP` 으로 바뀌고, 지우면 `MY SHOP` 으로 돌아와요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 4분

| 코드 | 뜻 |
|---|---|
| `document.title = ...` | 브라우저 탭 제목 바꾸기. JSX 밖, 즉 **React 바깥**의 것이라 이펙트로 맞춰요 |
| `[searchText]` | `searchText` 가 바뀔 때마다 이 이펙트를 다시 실행 |

### 🔧 바꿔보기

⏱ 훈련생 실습 3분

- Step 2 이펙트의 `[searchText]` 를 `[]` 로 바꾸고 검색어를 쳐 보세요. 탭 제목이 바뀌나요? (→ 안 바뀌어요. 처음 한 번만 실행되니까요.) 확인했으면 `[searchText]` 로 돌려 두세요.

---

## 2. fetch로 데이터 불러오기

> ⏱ [첫날 2~4교시] 강사 설명 총 24분 · 훈련생 실습 총 72분 (합계 96분)

### 개념 이해

⏱ 강사 설명 3분

Day 08 `main.js` 의 Step 5를 떠올려 보세요. (**읽기만 하세요.**)

```js
async function loadProducts() {
  try {
    const response = await fetch('./data/products.json');
    ...
    products = await response.json(); // 상태 바꾸기
    render();                         // 그리기
  } catch (error) { ... }
}

loadProducts();   // ← 파일이 실행될 때 한 번
```

React에서 "처음 한 번" 은 `useEffect(..., [])` 예요. `products = ...; render();` 두 줄은 `setProducts(...)` 한 줄이 돼요.

> ⚠️ 컴포넌트 함수 안에 그냥 `fetch(...).then(data => setProducts(data))` 를 쓰면 안 돼요. 받아 와서 `setProducts` → 다시 그리기 → 함수가 다시 실행되며 또 fetch → … **끝없이** 반복돼요. 그래서 이펙트에 넣고 `[]` 로 "처음 한 번" 을 정해요.

### ✍️ 따라 치기 — Step 3. products.json 불러오기

⏱ 훈련생 실습 22분

1. 맨 위 `import { useEffect, useState } from 'react';` **바로 아래에** 타입을 가져옵니다. (준비하기에서 복사한 `src/types.ts`)

```tsx
import type { Product } from './types.ts';
```

2. 그 **아래**(`function App() {` **위**, 함수 밖)에 "상품 목록을 가져오는 일"만 하는 함수를 만듭니다.

```tsx
async function fetchProducts(): Promise<Product[]> {
  const response = await fetch('/products.json');
  const data: Product[] = await response.json();
  return data;
}
```

3. `const [searchText, ...]` **아래에** state 를 하나 더 만듭니다. 빈 배열로 시작하니 **안에 들어갈 타입을 꼭 적어요.**

```tsx
  const [products, setProducts] = useState<Product[]>([]);
```

4. Step 1의 `useEffect(() => { console.log(...); }, []);` 를 **지우고**, 그 자리에 칩니다. 먼저 앞부분:

```tsx
  useEffect(() => {
    let ignore = false;

    async function loadProducts() {
      const data = await fetchProducts();
      if (!ignore) {
        setProducts(data);
      }
    }
```

**바로 아래에** 뒷부분:

```tsx
    loadProducts();

    return () => {
      ignore = true;
    };
  }, []);
```

5. return 안을 `<>` `</>` 로 감싸고, `</header>` **아래에** 개수 한 줄을 추가합니다.

```tsx
  return (
    <>
      <header className="header">
        ...(그대로)...
      </header>
      <p className="result-count">{products.length}개 상품</p>
    </>
  );
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

머리 영역 아래에 `8개 상품` 이 보여요. 아주 잠깐 `0개 상품` 이 보였다가 바뀌는 걸 볼 수도 있어요. (처음엔 빈 배열 `[]` 이니까요!)
**F12 → Network(네트워크)** 탭을 열고 새로고침하면 `products.json` 요청이 보여요. 개발 중에는 Step 1처럼 **두 번** 요청될 수 있어요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 9분

| 코드 | 뜻 |
|---|---|
| `import type { Product }` | **타입만** 가져오기 (Day 12). 실행 코드에는 남지 않아요 |
| `async function fetchProducts(): Promise<Product[]>` | `()` 뒤의 `: Promise<Product[]>` 는 **돌려주는 값의 타입**이에요. async 함수는 값을 바로 못 주고 "나중에 줄게"(Promise)를 돌려주니까, "나중에 Product 배열을 줄게"라고 적어요 |
| `const data: Product[] = await response.json();` | `response.json()` 은 무슨 모양이 올지 몰라요. 그래서 "이건 Product 배열이야"라고 **이름표(약속)** 를 붙여요. 아래 💡 를 꼭 읽어 보세요 |
| `useState<Product[]>([])` | 처음엔 빈 배열. `[]` 만 보고는 무엇이 들어갈지 몰라서 꺾쇠 `<>` 로 알려 줘요(**제네릭**). 불러오기 전에도 `products.length`, `products.map` 이 오류 없이 돌아가요 |
| `const data = await fetchProducts();` | 여기는 타입을 안 적었지만, `fetchProducts` 가 `Promise<Product[]>` 라서 `data` 는 저절로 `Product[]` 예요(**추론**, Day 11). VS Code에서 `data` 에 마우스를 올려 보세요 |
| `async function loadProducts()` | `useEffect` 에 주는 함수 자체는 `async` 로 만들 수 없어서, **안에** async 함수를 만들고 바로 불러요 |
| `fetch('/products.json')` | `/` 로 시작 = `public` 폴더의 파일 |
| `let ignore = false;` / `return () => { ignore = true; };` | 정리 함수가 `ignore` 를 `true` 로 바꿔, **이미 정리된 이펙트의 늦은 응답은 무시**해요. react.dev가 데이터 불러오기 이펙트에 권하는 방법이에요 |
| `if (!ignore)` | 아직 유효한 이펙트일 때만 state 바꾸기 |

### 💡 타입 이름표는 "검사"가 아니라 "약속"

⏱ 강사 설명 3분

`const data: Product[] = ...` 라고 적어도, TypeScript 가 **실제로 받은 데이터를 열어 보고 확인하지는 않아요.** 타입은 실행할 때 지워지기 때문이에요. "서버가 이 모양으로 줄 거야"라는 **우리의 약속**이고, TypeScript 는 그 약속을 믿고 그다음 코드(`product.name`, `product.price` …)를 검사해 줘요. 그래서 `public/products.json` 은 `src/types.ts` 의 `Product` 모양과 **늘 같게** 지켜야 해요. (공통 데이터를 바꾸지 않는 이유가 하나 더 생겼죠?)

### 💥 일부러 틀려 보기 — 빈 배열에 타입을 안 적으면

⏱ 훈련생 실습 6분

`useState<Product[]>([])` 에서 `<Product[]>` 를 지워 `useState([])` 로 바꾸고 저장하세요. 화면은 **그대로 잘 나와요.** (`npm run dev` 는 타입 검사를 하지 않아요.) 이번엔 개발 서버 터미널은 그대로 두고 **새 터미널**에서 `npm run build` 를 쳐 보세요.

```
src/App.tsx:20:21 - error TS2345: Argument of type 'Product[]' is not assignable to parameter of type 'SetStateAction<never[]>'.
  Type 'Product[]' is not assignable to type 'never[]'.
    Type 'Product' is not assignable to type 'never'.

20         setProducts(data);
                       ~~~~


Found 1 error in src/App.tsx:20
```

- `src/App.tsx:20:21` → 20번째 줄 21번째 칸, `setProducts(data)` 의 `data` 에서 문제 발견 (Day 11에서 배운 `파일:줄:칸 - error TS번호: 설명` 순서예요. 빈 줄을 다르게 두었다면 줄 번호는 조금 달라요)
- `never[]` → 빈 배열 `[]` 만 보고 TypeScript 가 "**아무것도 못 들어가는** 배열"로 정해 버렸어요. 그래서 Product 배열을 넣으려니 "안 맞아요"라고 해요.
- 처음값으로 알 수 있는 `useState('')`, `useState(true)` 는 추론으로 충분하지만, **빈 배열·null 로 시작할 때는 꼭 `<타입>` 을 적어요.** `<Product[]>` 를 다시 넣고 `npm run build` 를 치면 오류 없이 `✓ built in ...` 이 나와요.

### ✍️ 따라 치기 — Step 4. 로딩 상태 보여 주기

⏱ 훈련생 실습 8분

1. `const [products, ...]` **아래에** state 를 추가합니다.

```tsx
  const [isLoading, setIsLoading] = useState(true);
```

2. `loadProducts` 안의 `if (!ignore) { ... }` 안에 한 줄을 추가합니다.

```tsx
      if (!ignore) {
        setProducts(data);
        setIsLoading(false);   // ← 새로 추가
      }
```

3. 개수 줄을 아래로 바꿉니다.

```tsx
      <p className="result-count">{isLoading ? '불러오는 중...' : `${products.length}개 상품`}</p>
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

너무 빨라서 거의 안 보이지만, 처음 아주 잠깐 `불러오는 중...` (Day 08과 같은 문구)이 나왔다가 `8개 상품` 으로 바뀌어요.
천천히 보고 싶으면 **F12 → Network** 탭 위쪽 **No throttling** 을 **Slow 4G**(또는 3G)로 바꾸고 새로고침해 보세요. 다 보고 나면 **No throttling** 으로 돌려 두세요. (메뉴 이름은 Chrome 버전에 따라 조금 다를 수 있어요.)

### ✍️ 따라 치기 — Step 5. 오류 상태 보여 주기

⏱ 훈련생 실습 24분

1. `const [isLoading, ...]` **아래에** state 를 추가합니다.

```tsx
  const [error, setError] = useState('');
```

2. 함수 밖의 `fetchProducts` 에 응답 확인을 넣습니다. `const response = ...` 줄 **바로 아래에** 세 줄을 추가해요.

```tsx
async function fetchProducts(): Promise<Product[]> {
  const response = await fetch('/products.json');
  if (!response.ok) {                                                          // ← 새로 추가
    throw new Error(`상품을 불러오지 못했어요 (상태 코드 ${response.status})`);  // ← 새로 추가
  }                                                                            // ← 새로 추가
  const data: Product[] = await response.json();
  return data;
}
```

3. `useEffect` 안의 `loadProducts` 함수를 아래처럼 **try / catch / finally** 로 바꿉니다. 먼저 try 부분:

```tsx
    async function loadProducts() {
      try {
        const data = await fetchProducts();
        if (!ignore) {
          setProducts(data);
        }
```

**바로 아래에** catch 와 finally:

```tsx
      } catch (err) {
        const message = err instanceof Error ? err.message : String(err);
        console.error(message);
        if (!ignore) {
          setError('상품을 불러오지 못했어요. 잠시 후 다시 시도해 주세요.');
        }
      } finally {
        if (!ignore) {
          setIsLoading(false);
        }
      }
    }
```

(Step 4에서 `if (!ignore)` 안에 넣었던 `setIsLoading(false);` 는 이제 `finally` 로 옮겼으니 try 안에서는 빠져요.)

4. 문구가 세 가지(로딩/오류/개수)가 되니 삼항을 겹치는 대신 **변수 + if** 로 고릅니다. 두 번째 `useEffect` **아래**, `return (` **위에** 칩니다.

```tsx
  let countText = `${products.length}개 상품`;
  if (isLoading) {
    countText = '불러오는 중...';
  } else if (error !== '') {
    countText = error;
  }
```

5. 개수 줄을 아래로 바꿉니다.

```tsx
      <p className="result-count">{countText}</p>
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

화면은 Step 4와 같아요(`8개 상품`). 오류 상황은 아래 "틀려 보기"로 확인해요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 7분

| 코드 | 뜻 |
|---|---|
| `try { ... }` | 이 안을 **시도**해요. 중간에 오류가 나면 나머지는 건너뛰고 `catch` 로 가요 (Day 07) |
| `throw new Error('...')` | 오류를 **일부러** 던지기. `fetchProducts` 안에서 던져도, 그 함수를 `await` 한 `loadProducts` 의 `catch` 로 와요 (Day 07·08) |
| `catch (err) { ... }` | 오류가 나면 실행. 받은 오류 이름을 `error` 가 아니라 **`err`** 로 지은 까닭: `error` 는 이미 state 이름으로 쓰고 있어서, 같은 이름을 쓰면 헷갈리고 state 를 가려 버려요. `err` 의 타입은 **`unknown`**(무엇이 던져졌는지 모름)이에요 |
| `err instanceof Error ? err.message : String(err)` | `throw` 는 `Error` 말고 글자·숫자 같은 **아무 값**이나 던질 수 있어서 `err` 는 `unknown` 이에요. "Error 로 만든 값이니?"(`instanceof Error`)를 확인한 쪽에서만 `err.message` 를 꺼내고, 아니면 `String(err)` 로 글자로 바꿔요. 이렇게 확인해서 타입 범위를 줄이는 것을 **좁히기**라고 해요 |
| `finally { ... }` | **오늘 처음 나온 문법.** 성공해도, 실패해도 **마지막에 꼭** 실행돼요. "불러오는 중 끝내기"처럼 어느 쪽이든 해야 하는 일을 여기에 둬요 |

`finally` 가 언제 실행되는지 짧은 예로 보면 이래요. (**읽기만 하세요.**)

```ts
try {
  console.log('1. 시도');
  throw new Error('문제 발생');
} catch (err) {
  console.log('2. 실패 처리');
} finally {
  console.log('3. 마지막 정리');
}
// 출력: 1. 시도 → 2. 실패 처리 → 3. 마지막 정리
// throw 줄을 지우면: 1. 시도 → 3. 마지막 정리 (catch 는 건너뜀, finally 는 실행)
```

### 💥 일부러 틀려 보기 (두 가지)

⏱ 훈련생 실습 6분

**① 주소 오타** — `fetchProducts` 안의 `fetch('/products.json')` 을 `fetch('/product.json')` (s 하나 빼기)으로 바꾸고 저장하세요.

화면에는 `상품을 불러오지 못했어요. 잠시 후 다시 시도해 주세요.` 가 나오고, 콘솔에는 이런 빨간 글씨가 보여요.

```
Unexpected token '<', "<!doctype "... is not valid JSON
```

(우리 코드는 `err.message` 글자만 찍어서 앞에 `SyntaxError:` 는 안 붙어요. 이 오류의 종류는 SyntaxError(JSON 모양이 아님)예요.)

- 이상하죠? 없는 파일인데 상태 코드 404가 아니에요. Vite 개발 서버는 **없는 주소를 요청하면 `index.html` 을 대신 보내 줘서** `response.ok` 는 `true` 예요.
- 그런데 받은 내용이 JSON이 아니라 `<!doctype html>...` 로 시작하는 HTML이라서, `response.json()` 이 "`<` 는 JSON이 아니에요"라며 오류를 던졌고 → `catch` 가 잡았어요.
- 오류 메시지에 `"<!doctype "` 이 보이면 **주소가 틀렸다**는 신호예요. 다시 `/products.json` 으로 고쳐 두세요.
- `const data: Product[]` 이름표가 있어도 이 문제는 **TypeScript 가 미리 못 잡아요.** 타입은 "약속"일 뿐, 실제로 무엇이 오는지는 실행해 봐야 알아요. 그래서 `try/catch` 가 여전히 필요해요.

**② 타입 오류 — 확인 없이 `unknown` 꺼내 쓰기** — `catch` 안의 `err instanceof Error ? err.message : String(err)` 를 `err.message` 로 줄이고 저장한 뒤, 새 터미널에서 `npm run build` 를 쳐 보세요.

```
src/App.tsx:29:25 - error TS18046: 'err' is of type 'unknown'.

29         const message = err.message;
                           ~~~


Found 1 error in src/App.tsx:29
```

- "`err` 는 `unknown` 타입이에요" → 확인(좁히기) 없이는 `message` 가 있다고 장담할 수 없다는 뜻이에요. 원래대로 돌려 두세요.

### 💡 왜 이렇게 쓸까?

⏱ 강사 설명 2분

`console.error(message)` 는 **개발자**를 위한 자세한 내용, `setError('...')` 는 **사용자**를 위한 쉬운 문구예요. 사용자에게 `SyntaxError ...` 를 보여 주면 놀라겠죠? Day 08과 같은 원칙이에요.

---

## 3. 상품 앱 완성하기 — Day 08을 React로

> ⏱ [첫날 4교시~둘째 날 2교시] 강사 설명 총 13분 · 훈련생 실습 총 93분 (합계 106분)

이제 Day 08 앱과 **같은 화면, 같은 클래스 이름**으로 완성해요. 기준은 `docs/shared/product-app-markup.html` 이에요.

### ✍️ 따라 치기 — Step 6. 화면 뼈대 옮기기

⏱ 훈련생 실습 16분

`product-app-markup.html` 을 열어 보면 `header` → `nav.filters` → `p.result-count` → `ul.product-list` → `p.empty` 순서예요. HTML을 JSX로 옮길 때는 Day 11의 규칙대로 `class` → `className`, `<input ...>` → `<input ... />` 로 바꿔요.

1. 맨 위 타입 import 를 바꿔 `Category` 도 가져옵니다.

```tsx
import type { Category, Product } from './types.ts';
```

2. import 줄들 **바로 아래**(`async function fetchProducts` **위**, 함수 밖)에 버튼 값의 타입과 카테고리 배열을 만듭니다.

```tsx
type CategoryFilter = '전체' | Category;

const categories: CategoryFilter[] = ['전체', '상의', '하의', '신발', '가방'];
```

| 코드 | 뜻 |
|---|---|
| `type CategoryFilter = '전체' \| Category;` | 버튼에 쓰는 값은 `'전체'` **또는** `Category`(`'상의' \| '하의' \| '신발' \| '가방'`) 중 하나 — Day 14와 같은 유니언 타입이에요 |
| `CategoryFilter[]` | 그런 값들의 배열. `'신방'` 처럼 오타를 넣으면 `npm run build` 가 잡아 줘요 |

3. return 안의 `</header>` 와 `<p className="result-count">` **사이에** 카테고리 버튼 줄을 칩니다. (Day 14 Step 4와 같아요)

```tsx
      <nav className="filters">
        {categories.map((category) => (
          <button key={category} className="filter-btn" type="button">
            {category}
          </button>
        ))}
      </nav>
```

4. `<p className="result-count">...</p>` **아래에** 목록을 칩니다. 아직은 이름만.

```tsx
      <ul className="product-list">
        {products.map((product) => (
          <li key={product.id} className="product-card">
            {product.name}
          </li>
        ))}
      </ul>
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

Day 08과 같은 머리 영역(검색창 포함), 동그란 버튼 5개, `8개 상품`, 이름만 든 흰 상자 8개.

### ✍️ 따라 치기 — Step 7. ProductCard 컴포넌트 가져오기

⏱ 훈련생 실습 21분

Day 14에서 만든 것과 **같은** 파일 두 개를 만들어요. (Day 14 프로젝트에서 복사해 와도 돼요. 이미 직접 친 코드니까요.)

1. `src/utils.ts` — Day 08의 `utils.js` 에서 매개변수에 `: number` 만 붙었어요. (붙이지 않으면 `price` 가 무슨 값인지 몰라서 `npm run build` 가 오류를 내요)

```ts
export const formatPrice = (price: number) => `${price.toLocaleString('ko-KR')}원`;
```

2. `src/components/ProductCard.tsx` — Day 14 Step 6과 같아요.

```tsx
import { formatPrice } from '../utils.ts';
import type { Product } from '../types.ts';

type ProductCardProps = {
  product: Product;
};

function ProductCard({ product }: ProductCardProps) {
  return (
    <li className="product-card">
      <img className="product-image" src={product.image} alt={product.name} />
      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <h2 className="product-name">{product.name}</h2>
        <p className="product-price">{formatPrice(product.price)}</p>
      </div>
```

**바로 아래에**:

```tsx
      <button className="like-btn" type="button" aria-label="좋아요">
        {product.liked ? '♥' : '♡'}
      </button>
    </li>
  );
}

export default ProductCard;
```

3. `src/App.tsx` 맨 위 `import { useEffect, useState } from 'react';` **바로 아래에** 추가하고, `<ul>` 안을 바꿉니다.

```tsx
import ProductCard from './components/ProductCard.tsx';
```

```tsx
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

Day 08 앱과 똑같은 **상품 카드 8장**. 사진, 카테고리, 이름, `39,000원`, 하트 `♡`.

### ✍️ 따라 치기 — Step 8. 검색과 카테고리로 거르기

⏱ 훈련생 실습 11분

1. `const [searchText, ...]` **아래에** state 를 추가합니다. `'전체'` 만 보고 추론하면 "아무 글자"(string)가 되니, Step 6의 `CategoryFilter` 로 범위를 정해 줘요.

```tsx
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('전체');
```

2. `let countText = ...` **위에** 거른 목록을 계산합니다. Day 08의 `getVisibleProducts()` 와 **같은 조건**이에요.

```tsx
  const visibleProducts = products.filter((product) => {
    const matchCategory = selectedCategory === '전체' || product.category === selectedCategory;
    const matchSearch = product.name.includes(searchText.trim());
    return matchCategory && matchSearch;
  });
```

3. 카테고리 `<button ...>` 을 Day 14 Step 7처럼 바꿉니다.

```tsx
          <button
            key={category}
            className={category === selectedCategory ? 'filter-btn is-active' : 'filter-btn'}
            type="button"
            onClick={() => setSelectedCategory(category)}
          >
```

4. `<ul>` 안의 `products.map` 을 `visibleProducts.map` 으로 바꿉니다.

### 🤔 예상해 보기

⏱ 훈련생 실습 2분

`캔버스` 를 검색하면 어떤 상품이 남을까요? 그 상태에서 `신발` 을 누르면?

### 🔍 결과 확인

⏱ 훈련생 실습 2분

`캔버스` → **캔버스 스니커즈, 캔버스 토트백** 2장. 거기서 `신발` → **캔버스 스니커즈** 1장. 검색과 카테고리가 **함께** 적용돼요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 5분

| 코드 | 뜻 |
|---|---|
| `searchText.trim()` | Day 08은 입력할 때 바로 `trim()` 해서 저장했지만, React의 제어 입력창에 그렇게 하면 **빈칸을 칠 수가 없어요**(치자마자 잘리니까). 그래서 state에는 그대로 두고 **거를 때만** 잘라요 |
| `matchCategory && matchSearch` | 두 조건을 **모두** 통과해야 남아요 |
| `products.filter((product) => ...)` | `product` 에 타입을 안 적어도 돼요. `products` 가 `Product[]` 라서 `product` 는 저절로 `Product` 예요(추론). 그래서 `product.nmae` 같은 오타는 `npm run build` 가 `Property 'nmae' does not exist on type 'Product'` 로 잡아 줘요 |

### ✍️ 따라 치기 — Step 9. 결과 개수와 빈 화면 메시지

⏱ 훈련생 실습 6분

1. `let countText = ...` 첫 줄의 `products.length` 를 `visibleProducts.length` 로 바꿉니다.

```tsx
  let countText = `${visibleProducts.length}개 상품`;
```

2. `if ... else if ...` **아래에** 한 줄 추가합니다.

```tsx
  const showEmpty = !isLoading && error === '' && visibleProducts.length === 0;
```

3. `</ul>` **아래에** 추가합니다.

```tsx
      {showEmpty && <p className="empty">조건에 맞는 상품이 없어요.</p>}
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

`가방` → `2개 상품`. `없는상품` 을 검색하면 `0개 상품` 과 `조건에 맞는 상품이 없어요.`

### 💡 왜 조건이 세 개일까?

⏱ 강사 설명 2분

`visibleProducts.length === 0` 만 쓰면, **불러오는 중**에도(아직 `[]`) "없어요"가 잠깐 떠요. 데이터가 없는 게 아니라 **아직 안 온 것**인데 말이죠. 그래서 "로딩도 오류도 아닐 때"를 함께 확인해요.

### ✍️ 따라 치기 — Step 10. 좋아요 토글하기

⏱ 훈련생 실습 18분

`products` 는 App 이 가지고 있으니(Day 15 **state 끌어올리기**), 바꾸는 함수도 App 에 두고 ProductCard 에 내려 줘요.

1. `src/App.tsx` 의 두 번째 `useEffect` **아래에** 함수를 만듭니다. Day 08 Step 9의 `toggleLike` 와 같은 모양이에요. 함수를 따로 만들 때는 매개변수 타입(`id: number`)을 적어요.

```tsx
  function handleToggleLike(id: number) {
    setProducts(
      products.map((product) =>
        product.id === id ? { ...product, liked: !product.liked } : product
      )
    );
  }
```

2. `<ProductCard ... />` 에 prop 하나를 추가합니다.

```tsx
          <ProductCard key={product.id} product={product} onToggleLike={handleToggleLike} />
```

3. `src/components/ProductCard.tsx` 에서 props 타입과 받는 props 에 `onToggleLike` 를 추가하고, 하트 버튼에 `onClick` 을 붙입니다.

```tsx
type ProductCardProps = {
  product: Product;
  onToggleLike: (id: number) => void;
};

function ProductCard({ product, onToggleLike }: ProductCardProps) {
```

```tsx
      <button
        className="like-btn"
        type="button"
        aria-label="좋아요"
        onClick={() => onToggleLike(product.id)}
      >
```

4. 마지막으로 "처음 좋아요한 상품" 한 줄을 붙여요. `src/App.tsx` 의 `const showEmpty = ...` 줄 **아래에** 칩니다.

```tsx
  const firstLiked: Product | null = products.find((product) => product.liked) ?? null;
```

5. return 안의 `<p className="result-count">{countText}</p>` **바로 아래에** 칩니다.

```tsx
      <p className="result-count">♥ 처음 좋아요한 상품: {firstLiked?.name ?? '아직 없어요'}</p>
```

### 한 줄씩 뜯어보기

⏱ 강사 설명 6분

| 코드 | 뜻 |
|---|---|
| `handleToggleLike(id: number)` | 함수를 따로 만들 때는 매개변수 타입을 적어요 (적지 않으면 `npm run build` 가 TS7006 오류) |
| `onToggleLike: (id: number) => void;` | "숫자 id 하나를 받고, 돌려주는 값은 없는 함수" (Day 13·15의 함수 props 타입) |
| `products.find(...)` | 조건에 맞는 **첫** 상품. 못 찾으면 `undefined` (Day 04) |
| `?? null` | 왼쪽이 `null`/`undefined` 면 오른쪽 값. 못 찾았을 때를 `null`("없음")로 맞춰요 |
| `Product \| null` | "Product **또는** 없음". 좋아요한 상품이 하나도 없으면 `null` 이에요 |
| `firstLiked?.name` | `firstLiked` 가 있으면 `.name` 을 꺼내고, `null` 이면 오류 대신 `undefined` |
| `?? '아직 없어요'` | 그 결과가 `undefined` 면 `'아직 없어요'` 를 보여 줘요 |

### 🔍 결과 확인

⏱ 훈련생 실습 2분

처음에는 `♥ 처음 좋아요한 상품: 아직 없어요` (공통 데이터는 모두 `"liked": false` 예요).
하트를 누르면 `♡` ↔ `♥`, 그리고 `♥ 처음 좋아요한 상품:` 에 그 상품 이름이 나와요. `신발` 로 걸렀다가 `전체` 로 돌아와도 하트 상태가 **그대로 유지**돼요. (`products` state 안에 `liked` 가 저장돼 있으니까요.)

🎉 **Day 08 앱을 React로 다시 만들었어요!**

### 🔧 바꿔보기

⏱ 훈련생 실습 4분

- `public/products.json` 에서 `"id": 3` 상품(와이드 데님)의 `"liked": false` 를 `true` 로 바꾸고 저장 → F5. 처음부터 `♥` 로 보이죠? 데이터가 바뀌면 화면이 따라와요. 확인했으면 `false` 로 돌려 두세요. (공통 데이터라 원래대로!)
- Step 6의 `const categories: CategoryFilter[] = [...]` 에서 `'가방'` 을 지워 보세요. 가방 버튼이 사라지고, `전체` 를 고르면 가방 상품은 **여전히** 보여요. 버튼 목록과 데이터는 따로라는 뜻이에요. 확인했으면 다시 넣어 두세요.
- 같은 배열에서 `'가방'` 을 `'가뱡'` 으로 틀리게 쓰고 새 터미널에서 `npm run build` 를 쳐 보세요. `error TS2322: Type '"가뱡"' is not assignable to type 'CategoryFilter'.` 가 나와요. 유니언 타입 덕분에 **없는 카테고리 이름**을 화면에 띄우기 전에 잡아요. 확인했으면 `'가방'` 으로 고쳐 두세요.

### 💥 일부러 틀려 보기 — `null` 일 수 있는 값을 바로 꺼내면

⏱ 훈련생 실습 5분

Step 10 5번 줄의 `firstLiked?.name` 에서 `?` 를 지워 `firstLiked.name` 으로 바꾸고 저장하세요. 개발 서버 화면은 **새하얗게** 돼요. 처음엔 좋아요한 상품이 없어 `firstLiked` 가 `null` 인데 거기서 `.name` 을 꺼내려 했으니까요. 새 터미널에서 `npm run build` 를 치면 TypeScript 는 **실행하기 전에** 이 문제를 알려 줘요.

```
src/App.tsx:110:50 - error TS18047: 'firstLiked' is possibly 'null'.

110       <p className="result-count">♥ 처음 좋아요한 상품: {firstLiked.name ?? '아직 없어요'}</p>
                                                     ~~~~~~~~~~


Found 1 error in src/App.tsx:110
```

"`firstLiked` 는 null 일 수도 있어요." `?.` 를 되돌리면 통과해요. (`{firstLiked && <p>...</p>}` 처럼 **있을 때만** 그리는 방법도 같은 좁히기예요.)

이번엔 Step 10 4번 줄 끝의 ` ?? null` 을 지워 보세요. `find` 는 못 찾으면 `undefined` 를 주는데, 이름표는 `Product | null` 이라 약속이 안 맞아요.

```
src/App.tsx:81:9 - error TS2322: Type 'Product | undefined' is not assignable to type 'Product | null'.
  Type 'undefined' is not assignable to type 'Product | null'.
```

확인했으면 ` ?? null` 을 되돌려 두세요. (더 많은 표기는 [실무 TS 읽기 사전](../../docs/shared/ts-reading.md) 3절)

---

## 4. Day 08(JS) vs Day 16(React) 나란히 보기

> ⏱ [둘째 날 2교시] 강사 설명 18분

⏱ 바로 아래 본문 — 강사 설명 15분

Day 08 `01-javascript/day08-product-app/examples/main.js` (또는 내 `js-practice/js-day08/main.js`) 와 오늘 `src/App.tsx` 를 VS Code에 나란히 열어 보세요. (탭을 오른쪽 클릭 → **Split Right**)

| 하는 일 | Day 08 (JavaScript) | Day 16 (React) |
|---|---|---|
| 상태 보관 | `let products = [];` `let searchText = '';` `let selectedCategory = '전체';` | `useState` 로 같은 이름의 state 3개 + `isLoading`, `error` |
| 화면 요소 찾기 | `querySelector` / `querySelectorAll` 로 5개 (`searchInput`, `filterButtons` 등) | **없음.** JSX에 바로 씀 |
| 화면 구조 | `index.html` 에 뼈대, 카드는 JS가 만듦 | 전부 `App.tsx` 의 JSX (같은 클래스 이름) |
| 카드 만들기 | `createProductCard(product)` — `createElement` 로 요소 7종을 하나씩 만들고 `append` | `<ProductCard product={product} />` 컴포넌트 (JSX 12줄) |
| 가격 모양 | `formatPrice(product.price)` (`utils.js`) | **똑같이** `formatPrice` (`utils.ts`, 매개변수에 `: number` 만 더함) |
| 데이터 불러오기 | 파일 끝에서 `loadProducts();` 한 번 | `useEffect(..., [])` 안에서 한 번 |
| 불러온 뒤 | `products = await response.json(); render();` | `setProducts(data);` (다시 그리기는 React가) |
| 로딩 문구 | HTML에 `불러오는 중...` 을 미리 써 둠 | `isLoading` state → `countText` (Day 08의 `countText` 는 **요소**, Day 16의 `countText` 는 **글자**예요) |
| 오류 문구 | `countText.textContent = '상품을 불러오지...'` | `error` state → `countText` |
| 거르기 | `getVisibleProducts()` 함수 | `visibleProducts` 계산 (같은 조건) |
| 검색 | `addEventListener('input', ...)` → `searchText = value.trim(); render();` | `onChange={(event) => setSearchText(event.target.value)}` (거를 때 `trim()`) |
| 카테고리 버튼 클릭 | `forEach` 로 버튼마다 `addEventListener('click', ...)` | `onClick={() => setSelectedCategory(category)}` |
| 활성 버튼 모양 | `render()` 안에서 `classList.toggle('is-active', ...)` | `className={category === selectedCategory ? 'filter-btn is-active' : 'filter-btn'}` |
| 좋아요 | `toggleLike(id)` → `products = products.map(...)` → `render()` | `handleToggleLike(id)` → `setProducts(products.map(...))` |
| 목록 다시 그리기 | `productList.innerHTML = '';` 로 **전부 지우고** 새로 `append` | `visibleProducts.map(...)` — React가 **바뀐 카드만** 고침 |
| 개수 / 빈 문구 | `countText.textContent = ...` / `emptyMessage.hidden = ...` | `{countText}` / `{showEmpty && <p className="empty">...}` |
| CSS | `style.css` | `index.css` — **같은 파일**(`docs/shared/product-app.css`) |
| "다시 그려!" 를 부르는 곳 | `render()` 직접 호출 4곳 (불러온 뒤, 검색, 카테고리, 좋아요) | **0곳** |

### 💡 무엇이 달라졌나요?

⏱ 강사 설명 3분

- Day 08의 규칙은 "상태를 바꾸고 → **`render()` 를 부른다**" 였어요. React의 규칙은 "**state를 바꾼다.** 끝." 이에요.
- Day 08에서는 화면이 **어떻게** 바뀌는지(지우고, 만들고, 붙이고, 클래스 바꾸고)를 썼다면, React에서는 화면이 **무엇**이어야 하는지(state가 이럴 때 이런 모양)만 써요.
- 데이터 모양(`products.json` — 사진 주소 앞에 `/` 가 붙은 것만 달라요), 거르는 조건, 새 배열을 만드는 `map` + `...`, `formatPrice`, CSS는 **그대로** 썼어요. JavaScript 단원에서 배운 것이 React의 바탕이에요.

---

## 실습 과제

> ⏱ [둘째 날 2~4교시] 훈련생 실습 92분

### 기본 과제 — 보지 않고 다시 만들기 + 좋아요 개수

⏱ 훈련생 실습 58분

> 🔴 **AI 없이** 해요 · 막히면 🟡 "정답 말고 **힌트만** 줘"

강의 자료 `exercises/` 폴더를 VS Code로 열고, 터미널에서 `npm install` → `npm run dev`.
데이터(`public/products.json`), 상품 사진(`public/images/` 8장), 공통 CSS(`src/index.css`), `src/utils.ts`, `src/types.ts` 는 준비돼 있어요. `src/App.tsx` 와 `src/components/ProductCard.tsx` 의 **TODO** 를 번호 순서대로 채우세요. **README를 되도록 보지 말고** 해 보세요.

할 일 요약:
1. state 5개 만들기 (`searchText`, `selectedCategory`, `products`, `isLoading`, `error`)
2. `useEffect` 로 `/products.json` 불러오기 (`ok` 확인, `try`/`catch`/`finally`, `ignore` 정리)
3. 검색어 + 카테고리로 `visibleProducts` 계산하기
4. 결과 문구: 로딩 / 오류 / **`8개 상품 · 좋아요 2개`** (좋아요 개수는 새로 추가된 기능!)
5. 검색창 제어 컴포넌트 + 카테고리 버튼 `onClick`·`is-active`
6. `ProductCard` 로 목록 그리기 + `handleToggleLike` 만들어 내려 주기 (`ProductCard.tsx` 에서 `onToggleLike` 받기)
7. 로딩·오류가 아니고 0개일 때만 빈 목록 메시지

### 도전 과제 — 정렬과 "좋아요만 보기"

⏱ 훈련생 실습 19분

> 🟢 **AI 써도 돼요** — 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 해요

`exercises/challenge.md` 를 읽고 직접 설계해 보세요. (힌트만 있어요!)
- `<select>` 로 가격 정렬 (제어 컴포넌트 + `[...배열].sort(...)`)
- `♥ 좋아요만` 토글 버튼
- 검색·카테고리·좋아요만·정렬이 모두 함께 적용

정답은 `solutions/` 폴더에 있어요(`npm install` → `npm run dev`). **먼저 스스로 끝까지 해 본 다음** 비교하세요.

### 🤖 AI 실무 — fetch 오류 처리 추가 — 빌드로 검증

⏱ 훈련생 실습 15분

> 🟢 **AI 써요** — 이 회차의 🔴 과제(따라 치기·기본 과제)를 **AI 없이** 끝낸 뒤에 해요. 일하는 순서는 [AI 실무 7단계](../../docs/AI-실무-설계.md#ai-실무-7단계) 그대로예요. [로드맵](../../docs/AI-실무-설계.md#2-여섯-단계-로드맵)에서는 **4단계 · 에이전트 코딩(Claude Code)** 이에요.

| 도구 | AI 역할 | 오늘 익히는 실무 기술 |
|---|---|---|
| Claude Code (VS Code 터미널에서 `claude`) | 에이전트 | 작게 맡기고 **빌드·실행으로 검증** |

1. **맥락 주기**: (새 프로젝트 폴더라면 지난 회차 프로젝트의 `CLAUDE.md` 와 `.claude/` 폴더를 먼저 복사해 와요. Claude Code는 VS Code 터미널에서 **프로젝트 폴더로 이동한 뒤** `claude` 로 실행해요.) 계획 모드로 시작해요.
2. **요청(사양)**: 아래를 그대로 입력해요.

```text
useEffect 의 fetch 에 실패 처리(오류 메시지 화면)를 추가하는 계획을 세워 줘. 바꿀 파일은 하나만.
```

3. **검증**: Network 탭 Offline 으로 실패를 **직접 만들어** 화면을 확인하고 `npm run build` 를 통과시켜요.
4. **기록**: AI 사용 기록 3칸(맡긴 것 / 내가 고친 것 / 한 줄씩 설명할 수 있나?)을 채워요.

---

## 자주 나는 오류

> ⏱ [둘째 날 4교시] 강사 설명 8분

| 증상 (실제 메시지) | 원인 | 해결 |
|---|---|---|
| 화면에 `상품을 불러오지 못했어요...`, 콘솔: `Unexpected token '<', "<!doctype "... is not valid JSON` | fetch 주소 오타, 또는 `products.json` 이 `public` 이 아닌 곳에 있음 | `public/products.json` 위치와 `fetch('/products.json')` 철자 확인 |
| 카드에 사진이 안 나오고 상품 이름(`alt` 글자)이나 깨진 그림 표시만 보임. F12 → **Network** 탭에서 그 사진 이름을 눌러 응답(Response)을 보면 사진 대신 `<!doctype html>` 글자 (없는 파일이라 Vite가 `index.html` 을 대신 보냄) | 사진이 `public/images/` 가 아닌 곳에 있거나, 파일 이름이 다름 | `public/images/` 안에 `docs/shared/images/` 의 8개 파일이 **같은 이름**(`shirt.jpg` 등)으로 있는지 확인 |
| 콘솔에 로그가 두 번, Network에 요청이 두 번 | 개발 모드의 StrictMode 검사 (정상) | 그대로 두세요. 배포하면 한 번이에요 |
| 요청이 끝없이 반복되고 화면이 버벅임 | `useEffect` 의 `[]` 를 빠뜨렸거나, fetch 를 이펙트 밖(컴포넌트 함수 안)에서 함 | `useEffect(() => {...}, [])` 안에서만 fetch |
| 콘솔: `useEffect must not return anything besides a function, which is used for clean-up. It looks like you wrote useEffect(async () => ...) or returned a Promise. ...` | `useEffect(async () => {...})` 처럼 이펙트 함수 자체를 async 로 만듦 | 이펙트 **안에** async 함수를 만들고 불러요 |
| `npm run build`: `error TS2345: Argument of type '() => Promise<void>' is not assignable to parameter of type 'EffectCallback'.` | 위와 같은 실수(이펙트 함수에 `async`)를 TypeScript 가 미리 잡은 것 | 위와 같아요 |
| 화면은 그대로이고 하트를 눌러도 안 바뀜 + 콘솔: `Uncaught TypeError: onToggleLike is not a function` | `<ProductCard />` 에 `onToggleLike` 를 안 넘김 | `onToggleLike={handleToggleLike}` |
| `npm run build`: `error TS2741: Property 'onToggleLike' is missing in type '{ key: number; product: Product; }' but required in type 'ProductCardProps'.` | 위와 같은 실수. `ProductCardProps` 에 꼭 받아야 하는 칸으로 적어 둬서 TypeScript 가 알려 줘요 | `onToggleLike={handleToggleLike}` |
| `npm run build`: `error TS2345: Argument of type 'Product[]' is not assignable to parameter of type 'SetStateAction<never[]>'.` | `useState([])` 처럼 빈 배열에 타입을 안 적음 | `useState<Product[]>([])` |
| `npm run build`: `error TS18046: 'err' is of type 'unknown'.` | `catch (err)` 의 `err` 에서 바로 `err.message` 를 꺼냄 | `err instanceof Error ? err.message : String(err)` 처럼 확인한 뒤 쓰기 |
| `npm run build`: `error TS18047: 'firstLiked' is possibly 'null'.` | `Product \| null` 인 값을 확인 없이 씀 | `firstLiked?.name`, `firstLiked && ...` 또는 `if (firstLiked)` 로 좁히기 |
| 화면이 하얗고 콘솔: `Cannot read properties of null (reading 'name')` 같은 빨간 글씨 | 위와 같은 실수가 실행 중에 터진 것 (`npm run dev` 는 타입 검사를 안 해요) | 위와 같아요 |
| `npm run build`: `error TS7006: Parameter 'price' implicitly has an 'any' type.` | `utils.ts` 에서 `(price) =>` 처럼 매개변수 타입을 안 적음 | `(price: number) =>` |
| `npm run dev` 화면은 잘 나오는데 `npm run build` 만 실패 | `npm run dev` 는 타입 검사를 하지 않아요. `npm run build` 가 `tsc -b` 로 먼저 검사해요 | 오류 메시지의 `파일:줄:칸` 으로 가서 고치기 (Day 11) |
| 검색창에 빈칸이 안 쳐짐 | `setSearchText(event.target.value.trim())` 처럼 저장할 때 잘라 버림 | state 에는 그대로, 거를 때 `searchText.trim()` |
| 불러오는 동안 "조건에 맞는 상품이 없어요"가 잠깐 보임 | 빈 문구 조건에 로딩 확인이 없음 | `!isLoading && error === '' && ...` |

## 오늘의 체크리스트

> ⏱ [둘째 날 4교시] 훈련생 실습 5분

- [ ] `useEffect(할 일, [])` 와 `useEffect(할 일, [값])` 의 차이를 말할 수 있다
- [ ] 개발 모드에서 이펙트가 두 번 실행되는 이유를 안다
- [ ] `useEffect` 안에서 fetch 하고 `ignore` 로 정리할 수 있다
- [ ] `useState<Product[]>([])`, `Promise<Product[]>`, `const data: Product[]` 를 쓰고, 타입 이름표가 "검사가 아니라 약속"인 이유를 말할 수 있다
- [ ] `catch (err)` 의 `err` 가 `unknown` 인 이유와, `Product | null` 을 `?.`·`??`·`&&` 로 안전하게 쓰는 법을 안다
- [ ] 로딩·오류·결과 세 가지 상태를 화면에 나눠 보여 줄 수 있다
- [ ] Day 08 코드의 각 부분이 React에서 무엇이 됐는지 3가지 이상 짝지을 수 있다
- [ ] `npm run build` 와 `npm run lint` 가 오류 없이 끝난다

---

## 오늘 작업 커밋하기

> ⏱ [둘째 날 4교시] 훈련생 실습 5분

React 단원에서는 **프로젝트 폴더 하나 = Git 저장소 하나**예요. 오늘 만든 `my-shop` 폴더를 저장소로 만들어 GitHub에 올립니다. (`react-basic` 폴더는 프로젝트를 모아 두는 상자일 뿐이라 **여기서는 `git init` 을 하지 않아요.**)

먼저 `my-shop/.gitignore` 파일을 열어 보세요. Vite가 만들어 준 이 파일에 이미 `node_modules` 와 `dist` 줄이 들어 있어요. 그래서 크고 무거운 `node_modules` 폴더는 **Git에 올라가지 않아요.** (다른 컴퓨터에서는 `npm install` 로 다시 받으면 되니까요.)

> 커밋 메시지는 Day 11에서 정한 약속대로 `feat:`(기능 추가), `fix:`(고침), `style:`(모양), `docs:`(문서) 이름표로 시작해요.

**1. 저장소 만들고 첫 커밋** — 개발 서버 터미널은 그대로 두고 **새 터미널**(`+`)을 엽니다. 새 터미널은 VS Code로 연 폴더인 `react-basic` 에서 열려요. **먼저 프로젝트 폴더로 들어갑니다.**

```bash
cd my-shop
git init
git add .
git commit -m "feat: useEffect·fetch로 상품 카드 목록 앱 React 재구현"
```

- 줄 앞에 `my-shop` 가 보이는 상태에서 `git init` 을 쳐야 해요. 실수로 `react-basic` 에서 `git init` 했다면 Day 09 "자주 나는 오류" 표에서 **엉뚱한 폴더에서 `git init` 했을 때**(그 폴더의 숨긴 `.git` 폴더 하나만 지우기) 해결법을 강사와 함께 따라 하세요.
- `git add .` 할 때 `warning: in the working copy of '...', LF will be replaced by CRLF` 같은 경고가 여러 줄 나올 수 있어요. Windows의 줄바꿈 방식 안내일 뿐이라 **무시해도 괜찮아요.**

**2. GitHub에 빈 저장소 만들기** — Day 10에서 한 것처럼 GitHub에서 **New repository** → 이름 `my-shop` → **Add a README file(README 추가) 옵션은 끈 채로** → **Create repository**.

**3. 연결하고 올리기** (`내아이디` 는 여러분 GitHub 아이디로)

```bash
git remote add origin https://github.com/내아이디/my-shop.git
git branch -M main
git push -u origin main
```

- `git branch -M main` 은 "지금 브랜치 이름을 **main 으로 확실히 맞추기**"예요. 이미 main 이면 아무 일도 안 해요. (GitHub 안내 화면에도 나오는 줄이에요.)

GitHub 저장소 페이지를 새로고침해서 `src`, `package.json` 등이 보이고 **`node_modules` 는 없으면** 성공!

> 오늘 이 프로젝트를 더 고쳤다면 `git add .` → `git commit -m "fix: 고친 내용"` → `git push` 세 줄이면 돼요.

## 다음 시간 예고

> ⏱ [둘째 날 4교시] 강사 설명 3분

React 기초 단원 끝! 수고했어요. 🎉
다음 시간에는 오늘 만든 `my-shop` 에 **가격 정렬 · 가격 범위 · 장바구니 담기**를 직접 붙이는 **React 실습**을 해요. 연습용 브랜치에서 작업하니 `my-shop` 은 오늘 상태 그대로 남아요.
오늘 만든 상품 앱은 페이지가 하나뿐이에요. 그다음 단원(React Router)부터는 **React Router** 로 여러 페이지(목록 → 상품 상세)를 만들고, CSS Modules와 Tailwind로 스타일을 다듬어요. 오늘 만든 `my-shop` 을 버리지 말고 잘 보관해 두세요.
