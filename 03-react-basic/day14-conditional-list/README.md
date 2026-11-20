# Day 14. 조건부 렌더링과 목록 — 상품 카드 목록 그리기

> 📅 과정 103~104일차 · [218일 목차](../../README.md)

> 🤖 **AI 사용**: 🔴 따라 치기·실습 과제는 **AI 없이** · 🟡 막히면 "정답 코드 말고 **힌트만** 줘"로 묻기 · 🟢 도전 과제는 AI를 써도 돼요. 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 내 것이에요 ([왜?](../../00-web/w01-start/README.md#ai를-쓰는-규칙))

> ⏱ **수업 시간**(예정): 이 회차는 **이틀**이에요(하루 4교시, 교시마다 수업 50분 + 쉬는 시간 10분). 강사 설명 총 98분 · 훈련생 실습 총 302분 = 수업 400분. 어느 날 몇 교시에 하는지는 절 제목 아래 `[첫날 N교시]` 를 보세요. 늦어져도 괜찮아요 — 기본 과제까지가 목표예요

> Figma에서 레이어 👁 를 켜고 끄듯, React에서는 **조건**에 따라 요소를 보이거나 숨겨요.
> 그리고 상품 8개를 카드 8장으로 만들 때, 카드를 8번 손으로 쓰지 않고 **배열을 `map`으로 돌려** 한 번에 그려요.
> 오늘은 Day 08과 같은 상품 데이터로 **상품 카드 목록**을 만들고, 상품 하나의 모양을 **`Product` 타입**으로 적어 둡니다.

> ✍️ **오늘의 약속**: 코드는 복사하지 말고 **직접 쳐 보세요.** 오타가 나고 그걸 고치는 과정이 공부입니다.
> 막히면 `examples/` 폴더의 완성본과 **한 줄씩** 비교해 보세요. (`examples/step6-product-card/` 처럼 Step 번호별 폴더에 그 단계의 `src` 파일이 들어 있어요.)
> 📘 처음 보는 TypeScript 표기는 [실무 TS 읽기 사전](../../docs/shared/ts-reading.md)에서 찾아보세요.
> 💾 코드를 여러 조각으로 나눠 칠 때, 조각을 다 치기 전에 저장하면 오류 창이 뜰 수 있어요. 마지막 조각까지 치고 저장하면 사라져요.

## 오늘의 목표

> ⏱ [첫날 1교시] 강사 설명 3분

- [ ] 삼항 연산자 `? :` 와 `&&` 로 조건에 따라 다른 화면을 그릴 수 있다.
- [ ] 배열을 `map` 으로 JSX 목록으로 바꾸고, 알맞은 `key` 를 붙일 수 있다.
- [ ] `filter` 로 거른 결과를 목록으로 그리고, 결과가 없을 때 안내 문구를 보여 줄 수 있다.
- [ ] 공통 타입 `Product`·`Category` 를 `src/types.ts` 에서 가져와 `Product[]`, `useState<CategoryFilter>` 처럼 쓸 수 있다.

## 오늘 쓰는 말 (용어 사전)

> ⏱ [첫날 1교시] 강사 설명 5분

| 용어 | 쉬운 뜻 |
|---|---|
| 조건부 렌더링 (Conditional rendering) | 조건에 따라 **무엇을 그릴지** 고르는 것. Figma 레이어 👁 켜고 끄기 |
| 삼항 연산자 `? :` | `조건 ? A : B` — 둘 중 하나 고르기 (Day 02) |
| `&&` (그리고) | `조건 && A` — 조건이 참일 때만 A. 거짓이면 **아무것도 안 그림** |
| 목록 렌더링 | 배열의 항목마다 같은 모양의 JSX를 그리는 것 |
| `map` | 배열의 값 하나하나를 바꿔 **새 배열**을 만드는 함수 (Day 04) |
| `filter` | 조건을 통과한 값만 남긴 **새 배열**을 만드는 함수 (Day 04) |
| `key` (키) | 목록의 항목마다 붙이는 **이름표.** React가 "어느 항목이 어느 항목인지" 구분하는 데 써요 |
| `id` | 데이터마다 붙은 고유 번호. 상품 데이터의 `"id": 1` 같은 것. key 로 가장 좋아요 |
| 형제 (Sibling) | 같은 부모 안에 나란히 있는 요소들 |
| `Product` (타입) | 상품 하나의 모양 설명서: `id`(숫자), `name`(글자), `category`, `price`, `image`, `liked`. `src/types.ts` 에 있어요 |
| `Category` (타입) | `'상의' \| '하의' \| '신발' \| '가방'` — 이 넷 **중 하나**만 들어갈 수 있는 유니언 타입 (Day 12의 `'primary' \| 'secondary'` 와 같은 모양) |
| `Product[]` | `Product` 가 여러 개 든 **배열**. `[]` 를 타입 뒤에 붙이면 "~들의 배열" |
| `import type` | **타입만** 가져오기 (Day 12). 실행 코드에는 남지 않아요 |
| 추론 (Inference) | 타입을 안 적어도 TS가 값을 보고 알아서 정하는 것 (Day 11). `products.map((product) => ...)` 의 `product` 는 저절로 `Product` |
| `export const` | 이름을 붙여 내보내기. 가져올 때는 `import { products } from ...` 처럼 **중괄호** (Day 07) |

---

## 준비하기

> ⏱ [첫날 1교시] 강사 설명 총 10분 · 훈련생 실습 총 19분 (합계 29분)

1. VS Code로 `react-basic` 폴더를 엽니다. 어제 개발 서버는 `Ctrl + C` 로 끕니다.
2. 오늘 프로젝트를 만들고 켭니다. (`Oxlint`, `No`)

```bash
npm create vite@latest day14-list -- --template react-ts
cd day14-list
npm install
npm run dev
```

3. 공통 파일 준비 — 강의 자료의 `docs/shared/` 폴더에 Day 08과 Day 16이 **함께 쓰는** 기준 파일이 있어요. **내용을 바꾸지 말고** 그대로 씁니다. (상품 데이터는 Day 08 폴더의 것이 아니라 **꼭 `docs/shared/products.json`** 을 쓰세요. 사진 주소 한 가지만 달라요 — 아래 💡 참고)
   - `src/App.tsx` 를 열어 내용을 **먼저 전부 지우고 저장** → 그다음 `src/App.css` 삭제 (순서가 바뀌면 App.tsx 가 지워진 App.css 를 찾느라 오류 창이 떠요. App.tsx 를 비운 동안 화면이 하얗게 되는 건 정상이에요. App.tsx 는 Step 1에서 새로 써요)
   - `src/index.css` 는 내용을 모두 지우고, `docs/shared/product-app.css` 의 내용을 **통째로 복사해 붙여 넣기**
   - `docs/shared/types.ts` 파일을 `src` 안에 **복사**하기 → `src/types.ts` (상품 모양 설명서. React·Next 단원이 모두 같은 파일을 써요)
   - `src` 안에 `data` 폴더와 `components` 폴더 만들기 (`data` 안의 파일은 Step 5에서 만들어요)
   - **상품 사진 8장**: `public` 안에 `images` 폴더를 만들고, 강의 자료 `docs/shared/images/` 에서 `shirt.jpg` `knit.jpg` `denim.jpg` `chino.jpg` `sneakers.jpg` `loafer.jpg` `crossbag.jpg` `tote.jpg` 8개를 복사 → `public/images/`

```
day14-list/
├─ public/
│  └─ images/           ← docs/shared/images 에서 상품 사진 8장 복사
│     ├─ shirt.jpg
│     ├─ knit.jpg
│     └─ ... (8개)
├─ src/
│  ├─ components/       ← Step 6에서 ProductCard.tsx
│  ├─ data/
│  │  └─ products.ts    ← Step 5에서 만들어요 (상품 8개)
│  ├─ App.tsx
│  ├─ index.css         ← docs/shared/product-app.css 내용
│  ├─ main.tsx
│  ├─ types.ts          ← docs/shared 에서 복사 (Product, Category 타입)
│  └─ utils.ts          ← Step 6에서 만들어요
├─ tsconfig.json · tsconfig.app.json · tsconfig.node.json   ← TypeScript 설정 (Vite가 만들어 줌, 고치지 않아요)
└─ vite.config.ts
```

강의 자료의 `docs/shared/products.json` 을 열어 보세요. Day 08에서 본 그 데이터예요. 딱 하나, 사진 주소만 앞에 `/` 가 붙었어요(Day 08 `images/shirt.jpg` → 오늘 `/images/shirt.jpg`). (**읽기만 하세요.**)

```json
[
  { "id": 1, "name": "린넨 셔츠", "category": "상의", "price": 39000, "image": "/images/shirt.jpg", "liked": false },
  { "id": 2, "name": "오버핏 니트", "category": "상의", "price": 49000, "image": "...", "liked": false },
  ...
]
```

> 💡 `"image": "/images/shirt.jpg"` 는 `public/images/shirt.jpg` 파일을 가리켜요. Day 11에서 배운 것처럼 `public` 안의 파일은 사이트 맨 위(루트) 주소에서 열리니까, 주소에는 `public` 을 빼고 `/` 로 시작해요. Day 08은 `/` 없는 상대 경로를 썼죠? React에서는 Day 17부터 `/products/3` 같은 하위 주소가 생기는데, 상대 경로는 그 주소 기준으로 바뀌어(`/products/images/...`) 사진이 깨져요. 그래서 React 단원은 처음부터 `/` 로 시작하는 경로를 써요.

이번엔 방금 복사한 `src/types.ts` 를 열어 보세요. 위 데이터 **한 줄(상품 하나)의 모양**을 적어 둔 설명서예요. (**읽기만 하세요.** 주석 몇 줄은 줄였어요.)

```ts
export type Category = '상의' | '하의' | '신발' | '가방';

export type Product = {
  id: number;
  name: string;
  category: Category;
  price: number; // 원 단위 숫자 (39000)
  image: string; // '/images/shirt.jpg' — public/ 기준 주소
  liked: boolean;
};
```

| 코드 | 뜻 |
|---|---|
| `export type Category = '상의' \| ...` | Day 12에서 배운 **유니언**. 카테고리는 이 넷 중 하나만 돼요. `'모자'` 는 안 돼요 |
| `export type Product = { ... }` | Day 12의 `type ButtonProps` 처럼 객체 모양에 이름 붙이기. `export` 라서 다른 파일이 가져다 쓸 수 있어요 |
| `category: Category;` | 칸의 타입 자리에 **다른 타입 이름**을 쓸 수도 있어요 |
| `liked: boolean;` | `boolean` = 참/거짓 (`true` / `false`) |

---

> 🔴 여기부터 실습 과제까지 **따라 치기는 AI 없이** · 막히면 🟡 "정답 말고 **힌트만** 줘"

## 1. 조건부 렌더링 — 보이기/숨기기

> ⏱ [첫날 1~2교시] 강사 설명 총 9분 · 훈련생 실습 총 35분 (합계 44분)

### 개념 이해

⏱ 강사 설명 5분

| 하고 싶은 것 | 쓰는 모양 | Figma로 비유 |
|---|---|---|
| 둘 중 **하나**를 그리기 | `{조건 ? <A /> : <B />}` | Variant 둘 중 하나 고르기 |
| 조건이 맞을 때**만** 그리기 | `{조건 && <A />}` | 레이어 👁 켜기/끄기 |

JSX의 `{}` 안에는 `if` 문을 못 쓰지만(Day 11), 이 두 연산자는 **값**이 되는 식이라 쓸 수 있어요. (Step 1~4는 타입을 따로 적지 않아요. TS가 처음값을 보고 **추론**해요.)

### ✍️ 따라 치기 — Step 1. 삼항 연산자로 둘 중 하나 보여 주기

⏱ 훈련생 실습 14분

`src/App.tsx` 의 내용을 **전부 지우고** 칩니다.

```tsx
function App() {
  const isLoggedIn = true;

  return (
    <>
      <header className="header">
        <h1>MY SHOP</h1>
        <p>{isLoggedIn ? '민지님, 반가워요!' : '로그인해 주세요.'}</p>
      </header>
    </>
  );
}

export default App;
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

흰 머리 영역 왼쪽에 `MY SHOP`, 오른쪽에 `민지님, 반가워요!` 가 보여요.

### 🔧 바꿔보기

⏱ 훈련생 실습 4분

- `const isLoggedIn = true;` 의 `true` 를 `false` 로 바꾸면? → `로그인해 주세요.` 확인했으면 `true` 로 돌려 두세요.

### ✍️ 따라 치기 — Step 2. && 로 있을 때만 보여 주기

⏱ 훈련생 실습 7분

`src/App.tsx` 의 `const isLoggedIn = true;` **바로 아래에** 변수를 하나 추가합니다.

```tsx
  const cartCount = 3;
```

`</header>` **바로 아래에** 한 줄 추가합니다.

```tsx
      </header>
      {cartCount > 0 && <p className="result-count">장바구니에 {cartCount}개 담겨 있어요.</p>}
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

머리 영역 아래에 회색 글씨 `장바구니에 3개 담겨 있어요.` 가 보여요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 4분

| 코드 | 뜻 |
|---|---|
| `cartCount > 0` | 참/거짓을 만드는 비교식 → `true` |
| `&& <p>...</p>` | 왼쪽이 참이면 `<p>` 를 그리고, 거짓이면 아무것도 안 그려요 |

### 🤔 예상해 보기

⏱ 훈련생 실습 2분

`const cartCount = 3;` 의 `3` 을 `0` 으로 바꾸면 화면이 어떻게 될까요? 먼저 적고 확인하세요. (→ 문구가 사라져요)

### 💥 일부러 틀려 보기

⏱ 훈련생 실습 4분

`cartCount` 가 `0` 인 채로, `{cartCount > 0 && ...}` 를 `{cartCount && ...}` 로 바꿔 보세요. (`> 0` 을 지우기)

화면에 엉뚱한 **`0`** 이 찍혀요! 오류 메시지도 없어요.
`&&` 는 왼쪽이 거짓 같은 값이면 **왼쪽 값 자체**를 돌려줘요. `false` 는 React가 안 그리지만 **숫자 `0` 은 그대로 그려요.** 그래서 `&&` 왼쪽에는 **꼭 참/거짓이 나오는 비교식**(`cartCount > 0`)을 쓰세요. (react.dev 공식 문서도 같은 주의를 줘요.)
다시 `{cartCount > 0 && ...}` 로 고치고, `0` 을 `3` 으로 돌려 두세요.

---

## 2. 목록 렌더링 — map과 key

> ⏱ [첫날 2~3교시] 강사 설명 총 15분 · 훈련생 실습 총 20분 (합계 35분)

### 개념 이해

⏱ 강사 설명 3분

Day 08에서는 `visibleProducts.map(...)` 으로 **카드 요소 배열**을 만든 다음 `append(...cards)` 로 붙였죠. React에서는 `map` 으로 **JSX 배열**을 만들어 `{}` 안에 넣기만 하면 돼요.

```
['상의', '하의', '신발', '가방']
        │  .map((category) => <button>{category}</button>)
        ▼
[<button>상의</button>, <button>하의</button>, <button>신발</button>, <button>가방</button>]
        │  {} 안에 넣으면
        ▼
화면에 버튼 4개
```

### ✍️ 따라 치기 — Step 3. map으로 목록 만들기

⏱ 훈련생 실습 10분

`src/App.tsx` 의 `const cartCount = 3;` **바로 아래에** 배열을 만듭니다.

```tsx
  const categories = ['상의', '하의', '신발', '가방'];
```

`{cartCount > 0 && ...}` 줄 **바로 아래에** 칩니다.

```tsx
      <nav className="filters">
        {categories.map((category) => (
          <button className="filter-btn" type="button">
            {category}
          </button>
        ))}
      </nav>
```

### 🔍 결과 확인

⏱ 훈련생 실습 3분

동그란 버튼 4개 `상의` `하의` `신발` `가방` 이 나란히 보여요. 그런데 **F12 → Console** 을 보면 빨간 글씨가 있어요.

```
Each child in a list should have a unique "key" prop.

Check the render method of `App`. See https://react.dev/link/warning-keys for more information.
```

"목록의 항목마다 겹치지 않는 `key` 가 있어야 해요" 라는 뜻이에요. 화면은 나오지만, 고쳐야 할 문제예요. Step 4에서 고쳐요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 6분

| 코드 | 뜻 |
|---|---|
| `categories.map((category) => (...))` | 배열 값 하나하나를 `category` 라는 이름으로 받아 JSX로 바꾸기 |
| `=> (` ... `)` | 화살표 함수가 **소괄호**로 JSX를 바로 돌려줘요 (여러 줄이라 괄호로 감쌈) |
| `))}` | 안쪽 `)` 는 JSX 감싼 괄호, 바깥 `)` 는 `map(` 의 괄호, `}` 는 JSX 중괄호 닫기 |
| `const categories = [...]` (타입 없음) | 타입을 안 적어도 TS가 글자 4개를 보고 **`string[]`(글자 배열)** 로 추론해요. 그래서 `category` 는 저절로 `string` |

### ✍️ 따라 치기 — Step 4. key 붙이기

⏱ 훈련생 실습 5분

`map` 안의 `<button` 에 `key={category}` 를 추가합니다.

```tsx
          <button key={category} className="filter-btn" type="button">
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

화면은 똑같고, 저장 후 **새로고침**(F5)하면 콘솔의 key 경고가 사라져요.

### 💡 key는 왜 필요할까?

⏱ 강사 설명 6분

Figma 레이어 이름을 `Rectangle 1`, `Rectangle 2` 로만 두면 순서가 바뀔 때 무엇이 무엇인지 헷갈리죠? key는 React가 쓰는 **레이어 이름표**예요. 항목이 추가·삭제·정렬돼도 "아, 이건 아까 그 `신발` 버튼이구나" 하고 알아봐서 필요한 것만 고쳐요.

| key 규칙 (react.dev) | 예 |
|---|---|
| **형제끼리** 겹치지 않아야 해요 | 카테고리 이름, 상품 `id` |
| 그릴 때마다 **바뀌면 안 돼요** | `key={Math.random()}` ❌ |
| 배열 **순서 번호**(index)는 피해요 | 항목이 추가·삭제되면 번호가 바뀌어 엉뚱한 항목과 짝지어질 수 있어요 |
| 데이터에 `id` 가 있으면 그걸 써요 | `key={product.id}` ✅ |
| `key` 는 map 이 돌려주는 **바깥 태그**에 붙여요 | `<li key=...>`, `<ProductCard key=... />` |

---

## 3. 상품 카드 목록 만들기

> ⏱ [첫날 3교시~둘째 날 1교시] 강사 설명 총 24분 · 훈련생 실습 총 62분 (합계 86분)

### 개념 이해 — 데이터에 타입 붙이기

⏱ 강사 설명 3분

Day 08에서는 `products.json` 을 `fetch` 로 불러왔죠. 오늘은 불러오기(Day 16) 대신, 상품 8개를 **TS 파일 안에 바로** 넣어 둡니다. 그리고 "이 배열은 `Product` 들의 배열이야"라고 **`Product[]`** 를 붙여요.

```
products: Product[]          ← "상품들의 배열"
  │ .map((product) => ...)
  ▼
product 는 저절로 Product    ← 추론! 그래서 product.name 은 string, product.price 는 number
```

### ✍️ 따라 치기 — Step 5. 상품 데이터를 목록으로 그리기

⏱ 훈련생 실습 17분

1. `src/data` 폴더 안에 `products.ts` 파일을 새로 만들고, 먼저 위쪽 세 줄과 넷째 줄 앞부분을 칩니다. (첫 줄 주석도 함께 쳐요.)

```ts
// src/data/products.ts — docs/shared/products.json 의 상품 8개를 그대로 붙여 넣고, 타입(Product[])만 붙였어요.
import type { Product } from '../types.ts';

export const products: Product[] = 
```

2. `docs/shared/products.json` 을 VS Code로 열어 내용 **전체**(`[` 부터 `]` 까지)를 복사한 뒤, 방금 친 `= ` 바로 뒤에 붙여 넣습니다. 마지막 `]` 뒤에 `;` 를 붙여요. (데이터 8줄은 손으로 치지 않고 붙여 넣어도 돼요. 값을 하나도 바꾸지 마세요.)

```ts
export const products: Product[] = [
  { "id": 1, "name": "린넨 셔츠", "category": "상의", "price": 39000, "image": "/images/shirt.jpg", "liked": false },
  ... (8개)
  { "id": 8, "name": "캔버스 토트백", "category": "가방", "price": 29000, "image": "/images/tote.jpg", "liked": false }
];
```

3. `src/App.tsx` **맨 위 첫 줄**에 import 를 추가합니다.

```tsx
import { products } from './data/products.ts';
```

4. 연습용 줄을 정리합니다. `const isLoggedIn = true;`, `const cartCount = 3;` 두 줄, `<p>{isLoggedIn ? ...}</p>` 줄, `{cartCount > 0 && ...}` 줄을 **지워요.** (`<header>` 안에는 `<h1>MY SHOP</h1>` 만 남아요.)
5. `</nav>` **바로 아래에** 상품 목록을 칩니다.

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

흰 상자 8개에 `린넨 셔츠`, `오버핏 니트`, … `캔버스 토트백` 이름이 보여요. 콘솔에 key 경고가 없어요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 6분

| 코드 | 뜻 |
|---|---|
| `import type { Product } from '../types.ts';` | Day 12에서 배운 **타입만 가져오기**. `../` 는 `data` 에서 한 폴더 위(`src`)로 |
| `export const products: Product[]` | "products 는 **Product 들의 배열**이야." 이름 붙여 내보내기라서 가져올 때 `{ products }` 중괄호 |
| `{ "id": 1, "name": ... }` | JSON을 그대로 붙여 넣어 `"이름"` 처럼 큰따옴표가 붙어 있지만, TS(=JS) 객체로도 올바른 모양이에요 |
| `products.map((product) => ...)` | `product` 에 타입을 안 적었지만 `products` 가 `Product[]` 라서 TS가 `Product` 로 **추론**해요 |

### 💡 왜 `products.json` 을 import 하지 않고 `.ts` 로 옮겼을까?

⏱ 강사 설명 4분

Vite에서는 JSON 파일도 `import` 로 바로 가져올 수 있어요. 그런데 JSON을 가져와 `Product[]` 자리에 넣으면 `npm run build` 에서 이런 타입 오류가 나요. (**읽기만 하세요.**)

```
error TS2322: Type '{ id: number; name: string; category: string; price: number; image: string; liked: boolean; }[]' is not assignable to type 'Product[]'.
  ...
    Types of property 'category' are incompatible.
      Type 'string' is not assignable to type 'Category'.
```

JSON 안의 `"상의"` 는 TS가 그냥 **아무 글자(`string`)** 로 읽어요. 그런데 `Product` 의 `category` 칸은 `'상의' | '하의' | '신발' | '가방'` 넷 중 하나만 받죠. "아무 글자"를 "넷 중 하나" 자리에 넣을 수 없다는 뜻이에요. 그래서 오늘은 데이터를 `.ts` 파일에 두고 처음부터 `Product[]` 로 검사받게 했어요. (Day 16에서 `fetch` 로 불러올 때는 다른 방법을 써요.)

### 💥 일부러 틀려 보기 — 타입 오류

⏱ 훈련생 실습 7분

`src/data/products.ts` 의 **첫 번째 상품**(린넨 셔츠)에서 `"category": "상의"` 를 `"category": "모자"` 로 바꾸고 저장해 보세요.

화면은 그대로 잘 나와요. `npm run dev` 는 타입을 **검사하지 않기** 때문이에요(Day 11). 이제 개발 서버 터미널 말고 **새 터미널**(`+`)을 열어 `cd day14-list` 로 들어간 뒤 `npm run build` 를 쳐 보세요.

```
src/data/products.ts:5:31 - error TS2322: Type '"모자"' is not assignable to type 'Category'.

5   { "id": 1, "name": "린넨 셔츠", "category": "모자", "price": 39000, "image": "/images/shirt.jpg", "liked": false },
                                ~~~~~~~~~~

  src/types.ts:11:3 - The expected type comes from property 'category' which is declared here on type 'Product'
    11   category: Category;
         ~~~~~~~~


Found 1 error in src/data/products.ts:5
```

- `src/data/products.ts:5:31` → products.ts 의 **5번째 줄 31번째 글자**(`"category"`)
- `TS2322` → "이 값은 그 자리에 **넣을 수 없어요**" (타입이 안 맞음)
- `Type '"모자"' is not assignable to type 'Category'` → "`'모자'` 는 `Category`(넷 중 하나) 자리에 못 들어가요"
- 그 아래 `The expected type comes from ...` → "그 규칙은 `types.ts` 11번째 줄의 `category: Category;` 에서 왔어요" 라는 **출처 안내**

데이터에 오타가 섞여도 TS가 빌드 전에 잡아 줘요. 다시 `"상의"` 로 고치고 `npm run build` 를 한 번 더 쳐서 `✓ built in ...` 이 나오는지 확인하세요.

### 💡 왜 이렇게 쓸까?

⏱ 강사 설명 3분

상품이 8개든 800개든 코드는 **이 6줄 그대로**예요. 데이터(`products.ts`)만 바뀌면 화면이 따라와요. 그리고 데이터의 **모양**은 `types.ts` 한 곳에 적혀 있어서, 모양이 틀린 데이터는 TS가 막아 줘요.

### ✍️ 따라 치기 — Step 6. ProductCard 컴포넌트로 나누기

⏱ 훈련생 실습 24분

Day 08의 `createProductCard(product)` 함수를 React **컴포넌트**로 만들어요. 화면 구조와 클래스 이름은 `docs/shared/product-app-markup.html` 과 **똑같이** 씁니다.

1. `src/utils.ts` 파일을 새로 만들고 칩니다. Day 08 `utils.js` 의 가격 도구에 **매개변수 타입**(`price: number`)만 붙였어요.

```ts
export const formatPrice = (price: number) => `${price.toLocaleString('ko-KR')}원`;
```

2. `src/components/ProductCard.tsx` 를 새로 만들고, 먼저 import 와 props 타입을 칩니다.

```tsx
import { formatPrice } from '../utils.ts';
import type { Product } from '../types.ts';

type ProductCardProps = {
  product: Product;
};
```

**바로 아래에** 컴포넌트 앞부분을 칩니다.

```tsx
function ProductCard({ product }: ProductCardProps) {
  return (
    <li className="product-card">
      <img className="product-image" src={product.image} alt={product.name} />
```

**바로 아래에** 정보 영역을 칩니다.

```tsx
      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <h2 className="product-name">{product.name}</h2>
        <p className="product-price">{formatPrice(product.price)}</p>
      </div>
```

**바로 아래에** 하트 버튼과 마무리를 칩니다.

```tsx
      <button className="like-btn" type="button" aria-label="좋아요">
        {product.liked ? '♥' : '♡'}
      </button>
    </li>
  );
}

export default ProductCard;
```

3. `src/App.tsx` 맨 위 `import { products } ...` **아래에** 한 줄 추가합니다.

```tsx
import ProductCard from './components/ProductCard.tsx';
```

4. `src/App.tsx` 의 `<ul className="product-list">` 안을 아래로 바꿉니다.

```tsx
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
```

### 🔍 결과 확인

⏱ 훈련생 실습 3분

Day 08 앱과 똑같은 **상품 카드 8장**이 보여요. 사진, 카테고리(작은 회색 글씨), 이름, `39,000원` 같은 가격, 오른쪽 위 하트 `♡`. (하트는 아직 눌러도 안 바뀌어요. Day 16에서!)

### 한 줄씩 뜯어보기

⏱ 강사 설명 8분

| 코드 | 뜻 |
|---|---|
| `(price: number) =>` | 매개변수 타입. 이걸 빼면 `price` 가 무슨 값인지 몰라 빌드 오류(`TS7006`)가 나요. 돌려주는 값(글자)은 TS가 **추론** |
| `import type { Product }` | 타입만 가져오기. 실행 코드 import(`formatPrice`) 다음 줄에 둬요 |
| `type ProductCardProps = { product: Product; };` | Day 12의 props 타입. 이번엔 칸 하나에 **`Product` 타입을 통째로** 넣었어요 |
| `{ product }: ProductCardProps` | 상품 객체 하나를 통째로 `product` 라는 prop 으로 받기 |
| `'../utils.ts'` | `../` = 한 폴더 **위로**. `components` 에서 `src` 로 올라가 `utils.ts` |
| `import { formatPrice }` | 이름 있는 export 는 중괄호로 가져와요 (Day 07) |
| `aria-label="좋아요"` | 화면 낭독기용 이름. `aria-*` 는 HTML처럼 하이픈 그대로 써요 |
| `<ProductCard key={product.id} product={product} />` | key 는 이제 map 의 바깥 태그인 **ProductCard** 에 붙여요 |

### 💥 일부러 틀려 보기 — 추론 확인하기

⏱ 훈련생 실습 5분

`ProductCard.tsx` 의 `{product.name}</h2>` 를 `{product.nmae}</h2>` 로 바꿔(오타) 저장하고, 새 터미널에서 `npm run build` 를 쳐 보세요.

```
src/components/ProductCard.tsx:14:47 - error TS2339: Property 'nmae' does not exist on type 'Product'.

14         <h2 className="product-name">{product.nmae}</h2>
                                                 ~~~~


Found 1 error in src/components/ProductCard.tsx:14
```

`TS2339` 는 "**그런 칸(속성)이 없어요**" — 오타를 의심하라는 신호예요. `on type 'Product'` 를 보세요. TS가 `product` 를 `Product` 로 알고 있다는 증거예요. 브라우저에서는 오류 없이 이름 자리만 **빈칸**이 돼서 찾기 어려운 실수인데, 빌드가 정확한 줄을 알려 줘요. 다시 `name` 으로 고쳐 두세요.

### 🔧 바꿔보기

⏱ 훈련생 실습 4분

- `src/data/products.ts` 에서 `"id": 1` 상품의 `"liked": false` 를 `true` 로 바꾸고 저장해 보세요. 린넨 셔츠의 하트가 `♥` 로 바뀌죠? 확인했으면 `false` 로 돌려 두세요. (공통 데이터라 원래대로!)

---

## 4. 거르고, 세고, 없으면 알려 주기

> ⏱ [둘째 날 1~2교시] 강사 설명 총 21분 · 훈련생 실습 총 50분 (합계 71분)

### 개념 이해

⏱ 강사 설명 3분

Day 08의 순서를 떠올려 보세요: **상태** → `getVisibleProducts()` 로 **거르기** → **그리기**. React에서도 똑같은데, `render()` 를 부르는 대신 state를 바꾸면 돼요.

```
selectedCategory (state)  →  products.filter(...)  →  visibleProducts  →  map 으로 그리기
     '신발'                     신발만 남기기              2개                카드 2장
```

카테고리 버튼의 값은 `'전체'` 또는 `Category` 넷 중 하나예요. 이걸 **`CategoryFilter`** 라는 유니언 타입으로 만들고, state 에도 꺾쇠 `<>` 로 알려 줘요.

### ✍️ 따라 치기 — Step 7. 카테고리 버튼으로 거르기

⏱ 훈련생 실습 18분

1. `src/App.tsx` **맨 위 첫 줄**에 `useState` import 를 추가합니다.

```tsx
import { useState } from 'react';
```

2. `import ProductCard ...` 줄 **바로 아래에** `Category` 타입을 가져옵니다.

```tsx
import type { Category } from './types.ts';
```

3. `function App() {` 안의 `const categories = [...]` 줄을 **지우고**, `function App() {` **바로 위**(함수 밖)에 타입과 `'전체'` 가 들어간 배열을 새로 만듭니다.

```tsx
type CategoryFilter = '전체' | Category;

const categories: readonly CategoryFilter[] = ['전체', '상의', '하의', '신발', '가방'];

function App() {
```

4. `function App() {` **바로 아래에** state 와 거른 목록을 만듭니다.

```tsx
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('전체');

  const visibleProducts = products.filter(
    (product) => selectedCategory === '전체' || product.category === selectedCategory
  );
```

5. `<nav className="filters">` 안의 `<button ...>` 을 아래로 바꿉니다. (`className` 과 `onClick` 이 바뀌어요.)

```tsx
          <button
            key={category}
            className={category === selectedCategory ? 'filter-btn is-active' : 'filter-btn'}
            type="button"
            onClick={() => setSelectedCategory(category)}
          >
```

6. `<ul className="product-list">` 안의 `products.map` 을 `visibleProducts.map` 으로 바꿉니다.

```tsx
        {visibleProducts.map((product) => (
```

### 🤔 예상해 보기

⏱ 훈련생 실습 2분

`신발` 버튼을 누르면 카드가 몇 장 남을까요? `src/data/products.ts` 를 보고 먼저 세어 보세요.

### 🔍 결과 확인

⏱ 훈련생 실습 2분

처음엔 `전체` 버튼이 검게 칠해져 있고 카드 8장. `신발` 을 누르면 `신발` 버튼이 검게 바뀌고 **캔버스 스니커즈, 레더 로퍼** 2장만 남아요. `전체` 를 누르면 다시 8장.

### 한 줄씩 뜯어보기

⏱ 강사 설명 9분

| 코드 | 뜻 |
|---|---|
| `type CategoryFilter = '전체' \| Category;` | 유니언에 유니언을 더하기 → `'전체' \| '상의' \| '하의' \| '신발' \| '가방'` 다섯 중 하나 |
| `const categories: readonly CategoryFilter[]` | "CategoryFilter 들의 배열". 그래서 map 안의 `category` 도 `CategoryFilter` 로 추론돼요 |
| `readonly` | "이 배열은 **바꾸지 않아요**" 표시. 버튼 목록은 정해진 값이라 붙였어요. `categories.push('모자')` 처럼 고치려 하면 `Property 'push' does not exist on type 'readonly CategoryFilter[]'.` 같은 오류로 막아요. 실무 코드에서 자주 봐요 |
| `useState<CategoryFilter>('전체')` | 꺾쇠 `<>` = state 에 들어갈 수 있는 값의 타입. 그냥 `useState('전체')` 면 **아무 글자(`string`)** 로 추론돼서 `setSelectedCategory('모자')` 같은 실수를 못 막아요 |
| `selectedCategory === '전체' \|\| product.category === selectedCategory` | "전체를 골랐거나, 카테고리가 같으면" 남기기. Day 08의 `matchCategory` 와 같아요 |
| `category === selectedCategory ? 'filter-btn is-active' : 'filter-btn'` | 고른 버튼에만 `is-active`. Day 08의 `classList.toggle('is-active', ...)` 대신 |
| `onClick={() => setSelectedCategory(category)}` | 누른 버튼의 카테고리 이름으로 state 바꾸기 |

### 💡 왜 visibleProducts 는 state가 아닐까?

⏱ 강사 설명 3분

`visibleProducts` 는 `products` 와 `selectedCategory` 만 있으면 **언제든 계산**할 수 있어요. 계산할 수 있는 값을 state로 또 만들면 둘이 어긋날 수 있어요. 그래서 **바뀌는 원인만 state**, 나머지는 그릴 때마다 계산해요. App 이 다시 그려질 때마다 이 줄이 다시 실행되니 항상 최신이에요. (`filter` 결과도 TS가 `Product[]` 로 추론해요.)

### ✍️ 따라 치기 — Step 8. 결과 개수와 빈 목록 메시지

⏱ 훈련생 실습 15분

1. `src/App.tsx` 의 `const categories ...` 줄 **바로 아래에**(함수 밖) 카테고리마다 이모지를 하나씩 정한 객체를 만듭니다.

```tsx
const categoryEmojis: Record<CategoryFilter, string> = {
  전체: '🛍️',
  상의: '👕',
  하의: '👖',
  신발: '👟',
  가방: '👜',
};
```

2. `</nav>` **바로 아래에** 개수 줄을 추가합니다. 앞에 지금 고른 카테고리의 이모지가 붙어요.

```tsx
      </nav>

      <p className="result-count">
        {categoryEmojis[selectedCategory]} {visibleProducts.length}개 상품
      </p>
```

3. `</ul>` **바로 아래에** 빈 목록 메시지를 추가합니다.

```tsx
      </ul>

      {visibleProducts.length === 0 && <p className="empty">조건에 맞는 상품이 없어요.</p>}
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

`전체` → `🛍️ 8개 상품`, `가방` → `👜 2개 상품`. 지금 데이터는 모든 카테고리에 상품이 있어서 빈 메시지는 아직 안 보여요. (Day 08 화면과 달라진 곳은 개수 앞 이모지 하나뿐이에요.)

### 한 줄씩 뜯어보기

⏱ 강사 설명 6분

| 코드 | 뜻 |
|---|---|
| `Record<CategoryFilter, string>` | "`CategoryFilter` 다섯 개를 **열쇠(이름)** 로, 글자(`string`)를 값으로 가진 객체". 다섯 중 하나라도 빠지면 오류로 알려 줘요 |
| `categoryEmojis[selectedCategory]` | 객체에서 `[열쇠]` 로 값 꺼내기. `selectedCategory` 가 `'가방'` 이면 `'👜'` |
| `visibleProducts.length` | 거른 배열의 개수 |
| (참고) `Array<Product>` | 실무 코드에서는 `Product[]` 를 `Array<Product>` 로 쓰기도 해요. **똑같은 뜻**이에요. 도전 과제 정답(`solutions/src/components/CategorySections.tsx`)에 한 번 써 두었어요 |

### 💥 일부러 틀려 보기 — 하나 빼먹기

⏱ 훈련생 실습 4분

`categoryEmojis` 에서 `가방: '👜',` 줄을 지우고 저장한 뒤, 새 터미널에서 `npm run build` 를 쳐 보세요.

```
src/App.tsx:10:7 - error TS2741: Property '가방' is missing in type '{ 전체: string; 상의: string; 하의: string; 신발: string; }' but required in type 'Record<CategoryFilter, string>'.
```

`TS2741` 은 "**꼭 있어야 하는 칸이 빠졌어요**" — `가방` 버튼을 눌렀을 때 이모지가 없는 실수를 미리 막아 줘요. 다시 `가방: '👜',` 를 넣어 두세요.

### 🤔 예상해 보기 — 없는 카테고리를 넣으면?

⏱ 훈련생 실습 3분

Step 7에서 만든 `const categories: readonly CategoryFilter[] = [...]` 배열 맨 끝에 `'모자'` 를 추가하면(`['전체', '상의', '하의', '신발', '가방', '모자']`) 어떻게 될까요? 먼저 적고, 바꾼 뒤 저장해서 새 터미널에서 `npm run build` 를 쳐 보세요.

```
src/App.tsx:8:78 - error TS2322: Type '"모자"' is not assignable to type 'CategoryFilter'.

8 const categories: readonly CategoryFilter[] = ['전체', '상의', '하의', '신발', '가방', '모자'];
                                                                               ~~~~
```

`'모자'` 는 `CategoryFilter` 다섯 개 중에 없어서 **빌드가 막혀요.** 데이터에 없는 버튼을 실수로 만드는 일을 TS가 미리 잡아 준 거예요. (`npm run dev` 화면에는 버튼이 생기지만, 빌드가 안 되니 배포할 수 없어요.) 확인했으면 `'모자'` 를 지워 두세요.

### 🔧 바꿔보기

⏱ 훈련생 실습 4분

- 빈 메시지를 보려면 거르는 조건을 바꿔 봐요. Step 7의 `filter` 안 조건 줄을 아래처럼 바꾸면(앞부분을 괄호로 감싸고 `&& product.price < 30000` 추가) 어떻게 될까요?
  ```tsx
      (product) => (selectedCategory === '전체' || product.category === selectedCategory) && product.price < 30000
  ```
  → 3만 원 미만은 `캔버스 토트백`(29,000원) 하나뿐이라 `가방` 은 `1개 상품`, `상의` 는 `0개 상품` 과 `조건에 맞는 상품이 없어요.` 확인했으면 원래대로 돌려 두세요.
- Step 8의 `{visibleProducts.length}개 상품` 을 `총 {visibleProducts.length}개` 로 바꿔 보세요.
- Step 8의 `categoryEmojis` 에서 `신발: '👟'` 를 `신발: '🥾'` 로 바꾸면 `신발` 을 눌렀을 때 개수 앞 이모지가 바뀌어요.

---

## 실습 과제

> ⏱ [둘째 날 2~4교시] 훈련생 실습 106분

### 기본 과제 — 상품 카드 목록 꾸미기

⏱ 훈련생 실습 67분

> 🔴 **AI 없이** 해요 · 막히면 🟡 "정답 말고 **힌트만** 줘"

강의 자료 `exercises/` 폴더를 VS Code로 열고, 터미널에서 `npm install` → `npm run dev`.
데이터(`src/data/products.ts`), 타입(`src/types.ts`), 상품 사진(`public/images/` 8장), 공통 CSS(`src/index.css`), `src/utils.ts` 는 준비돼 있어요. `src/components/ProductCard.tsx` 와 `src/App.tsx` 의 **TODO** 를 번호 순서대로 채우세요. (추가 스타일 `.badge` 는 `src/App.css` 에 있어요.)

> ⚠️ **주석으로 막아 둔 import 가 3줄 있어요.** 안 쓰는 import 가 있으면 `npm run build` 가 실패해서(`TS6133: ... is declared but its value is never read.`) 미리 막아 뒀어요. 그 TODO 를 할 때 줄 맨 앞의 `// ` 를 지우세요.
> - `ProductCard.tsx` 의 `// import { formatPrice } from '../utils.ts';` → TODO 1 할 때
> - `App.tsx` 의 `// import ProductCard from './components/ProductCard.tsx';` → TODO 4 할 때
> - `App.tsx` 의 `// import { useState } from 'react';` → TODO 5 할 때

할 일 요약:
1. `ProductCard.tsx`: 가격을 `formatPrice` 로 `39,000원` 처럼
2. `ProductCard.tsx`: 50,000원 이상이면 `무료배송` 딱지 (`&&`)
3. `ProductCard.tsx`: `liked` 에 따라 `♥` / `♡` (삼항)
4. `App.tsx`: `visibleProducts.map` 으로 `<ProductCard key=... product=... />` 그리기
5. `App.tsx`: `onlyCheap` state로 "5만 원 이하만" 버튼 토글 + 거르기 + 버튼 `is-active` (개수 `N개 상품` 은 미리 써 두었어요. 버튼을 누르면 숫자가 바뀌는지 확인)
6. `App.tsx`: 0개일 때만 빈 목록 메시지

다 했으면 터미널에서 `npm run build` 와 `npm run lint` 를 쳐서 **오류 0개**인지 확인하세요.

### 도전 과제 — 카테고리별로 묶어 보기

⏱ 훈련생 실습 19분

> 🟢 **AI 써도 돼요** — 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 해요

`exercises/challenge.md` 를 읽고 직접 설계해 보세요. (힌트만 있어요!)
- 카테고리마다 제목 + 그 카테고리 상품 카드 → **map 안에 map**
- 카테고리 배열에 `Category[]` 타입 붙이기
- key 경고 0개

정답은 `solutions/` 폴더에 있어요(`npm install` → `npm run dev`). **먼저 스스로 끝까지 해 본 다음** 비교하세요.

### 🤖 AI 실무 — 빈 목록·로딩 상태 테스트 데이터

⏱ 훈련생 실습 20분

> 🟢 **AI 써요** — 이 회차의 🔴 과제(따라 치기·기본 과제)를 **AI 없이** 끝낸 뒤에 해요. 일하는 순서는 [AI 실무 7단계](../../docs/AI-실무-설계.md#ai-실무-7단계) 그대로예요. [로드맵](../../docs/AI-실무-설계.md#2-여섯-단계-로드맵)에서는 **4단계 · 에이전트 코딩(Claude Code)** 이에요.

| 도구 | AI 역할 | 오늘 익히는 실무 기술 |
|---|---|---|
| Claude Code (VS Code 터미널에서 `claude`) | 에이전트 | **경계 상태**(빈 배열·1개·많음)까지 확인 |

1. **맥락 주기**: (새 프로젝트 폴더라면 지난 회차 프로젝트의 `CLAUDE.md` 와 `.claude/` 폴더를 먼저 복사해 와요. Claude Code는 VS Code 터미널에서 **프로젝트 폴더로 이동한 뒤** `claude` 로 실행해요.) CLAUDE.md 규칙이 있는 프로젝트에서 열어요.
2. **요청(사양)**: 아래를 그대로 입력해요.

```text
ProductList 가 상품 0개 · 1개 · 50개일 때를 확인할 수 있게 테스트용 데이터 파일을 만들어 줘. 기존 데이터는 건드리지 마.
```

3. **검증**: 세 경우를 **직접 바꿔 가며** 화면을 보고, key 경고가 콘솔에 없는지 확인해요. 끝나면 테스트 데이터를 지우거나 커밋하지 않아요.
4. **기록**: AI 사용 기록 3칸(맡긴 것 / 내가 고친 것 / 한 줄씩 설명할 수 있나?)을 채워요.

---

## 자주 나는 오류

> ⏱ [둘째 날 4교시] 강사 설명 8분

| 증상 (실제 메시지) | 원인 | 해결 |
|---|---|---|
| 콘솔: `Each child in a list should have a unique "key" prop.` | map 으로 만든 바깥 태그에 key 가 없음 | `key={product.id}` 처럼 붙이기 (안쪽 태그가 아니라 **바깥**) |
| 화면에 뜬금없는 `0` | `{count && ...}` 처럼 `&&` 왼쪽이 숫자 | `{count > 0 && ...}` |
| 목록이 하나도 안 나옴, 오류 없음 | `map(...)` 결과를 `{}` 안에 안 넣음, 또는 `=> {` 로 쓰고 `return` 을 빠뜨림 | `=> (` 로 바로 돌려주거나, `{ return (...); }` |
| 화면 오류 창: `Failed to resolve import "./data/products.ts" from "src/App.tsx". Does the file exist?` | `products.ts` 위치·이름이 다름 | `src/data/products.ts` 에 있는지 확인 |
| 빌드: `error TS2322: Type '"모자"' is not assignable to type 'Category'.` | 데이터나 배열에 `Category` 넷(또는 `CategoryFilter` 다섯)에 없는 글자를 넣음 | 오타 확인. 정말 새 카테고리가 필요하면 `types.ts` 부터 바꿔야 해요 (공통 파일이라 수업에서는 바꾸지 않아요) |
| 빌드: `error TS2339: Property 'nmae' does not exist on type 'Product'.` | 속성 이름 오타 | `types.ts` 의 `Product` 칸 이름(`id` `name` `category` `price` `image` `liked`)과 비교 |
| 빌드: `error TS2741: Property 'product' is missing in type '{ key: number; }' but required in type 'ProductCardProps'.` (`npm run dev` 화면은 하얗고 콘솔: `Uncaught TypeError: Cannot read properties of undefined (reading 'image')`) | `<ProductCard />` 에 `product` prop 을 안 넘김 | `product={product}` |
| 빌드: `error TS2322: Type '{ id: number; name: string; category: string; ... }[]' is not assignable to type 'Product[]'.` | `products.json` 을 import 해서 `Product[]` 에 넣음 (JSON의 category 는 그냥 `string`) | Step 5처럼 `src/data/products.ts` 에 `Product[]` 로 두기 |
| 빌드: `error TS6133: 'formatPrice' is declared but its value is never read.` | import 하고 아직 안 씀 | 쓰거나, 안 쓸 거면 import 줄 지우기 |
| 빌드: `error TS7006: Parameter 'price' implicitly has an 'any' type.` | `formatPrice` 의 매개변수 타입을 빼먹음 | `(price: number) =>` |
| 카드에 사진이 안 나오고 상품 이름(`alt` 글자)이나 깨진 그림 표시만 보임. F12 → **Network** 탭을 열고 새로고침 → 그 사진 이름을 눌러 응답(Response)을 보면 사진 대신 `<!doctype html>` 로 시작하는 글자가 와 있어요. (없는 파일을 물으면 Vite 개발 서버가 `index.html` 을 대신 보내요. 그래서 404 대신 이렇게 보여요) | 사진이 `public/images/` 가 아닌 곳에 있거나(예: `src/images/`), 파일 이름이 다름 | `public/images/` 안에 `docs/shared/images/` 의 8개 파일이 **같은 이름**(`shirt.jpg` 등)으로 있는지 확인 |
| 카테고리 버튼이 다 같은 모양 | `className` 조건에서 이름 오타 (`selectedCategory` 등) | 철자 확인 |

## 오늘의 체크리스트

> ⏱ [둘째 날 4교시] 훈련생 실습 5분

- [ ] 둘 중 하나는 `? :`, 있을 때만은 `&&` 로 쓸 수 있다
- [ ] `&&` 왼쪽에 숫자를 두면 `0` 이 찍힐 수 있다는 걸 안다
- [ ] `배열.map((item) => <태그 key={...}>...</태그>)` 를 쓸 수 있다
- [ ] key 로 index 대신 데이터의 `id` 를 쓰는 이유를 말할 수 있다
- [ ] state 로 거르기 조건만 두고, 보여 줄 목록은 `filter` 로 계산할 수 있다
- [ ] `src/types.ts` 의 `Product`·`Category` 를 `import type` 으로 가져와 `Product[]`, `useState<CategoryFilter>` 를 쓸 수 있다
- [ ] `Record<CategoryFilter, string>`, `readonly`, `Array<Product>` 를 보고 뜻을 말할 수 있다
- [ ] map 안의 `product` 가 `Product` 로 **추론**된다는 걸 오류 메시지(`on type 'Product'`)로 확인했다
- [ ] `npm run build` 와 `npm run lint` 가 오류 없이 끝난다

---

## 오늘 작업 커밋하기

> ⏱ [둘째 날 4교시] 훈련생 실습 5분

React 단원에서는 **프로젝트 폴더 하나 = Git 저장소 하나**예요. 오늘 만든 `day14-list` 폴더를 저장소로 만들어 GitHub에 올립니다. (`react-basic` 폴더는 프로젝트를 모아 두는 상자일 뿐이라 **여기서는 `git init` 을 하지 않아요.**)

먼저 `day14-list/.gitignore` 파일을 열어 보세요. Vite가 만들어 준 이 파일에 이미 `node_modules` 와 `dist` 줄이 들어 있어요. 그래서 크고 무거운 `node_modules` 폴더는 **Git에 올라가지 않아요.** (다른 컴퓨터에서는 `npm install` 로 다시 받으면 되니까요.)

> 커밋 메시지는 Day 11에서 정한 약속대로 `feat:`(기능 추가), `fix:`(고침), `style:`(모양), `docs:`(문서) 이름표로 시작해요.

**0. 올리기 전에 검사** — 새 터미널(`+`)에서 `cd day14-list` 로 들어가 아래 두 줄을 칩니다. `npm run build` 는 먼저 `tsc -b`(타입 검사)를 하고 통과해야 화면 파일을 만들어요(Day 11).

```bash
npm run build
npm run lint
```

`npm run lint` 는 **코드 습관 검사**(Oxlint, Day 11에서 본 `.oxlintrc.json` 의 규칙)예요. 타입 검사인 `npm run build` 와는 따로 돌아요. `npm run build` 끝에 `✓ built in ...`, `npm run lint` 에 `warning`·`error` 줄이 하나도 없으면 통과예요. `warning` 도 고치고 올려요. `error TS...` 가 나오면 위 "자주 나는 오류" 표에서 번호를 찾아 고치세요. (`dist/` 폴더가 생기지만 `.gitignore` 에 있어서 Git에 올라가지 않아요.)

**1. 저장소 만들고 첫 커밋** — 0번에서 연 새 터미널이 `react-basic` 에 있다면(새 터미널은 VS Code로 연 폴더에서 열려요) **먼저 프로젝트 폴더로 들어갑니다.** 이미 `day14-list` 안이라면 `cd` 줄은 건너뛰세요.

```bash
cd day14-list
git init
git add .
git commit -m "feat: 조건부 렌더링과 map으로 상품 카드 목록, Product 타입"
```

- 줄 앞에 `day14-list` 가 보이는 상태에서 `git init` 을 쳐야 해요. 실수로 `react-basic` 에서 `git init` 했다면 Day 09 "자주 나는 오류" 표에서 **엉뚱한 폴더에서 `git init` 했을 때**(그 폴더의 숨긴 `.git` 폴더 하나만 지우기) 해결법을 강사와 함께 따라 하세요.
- `git add .` 할 때 `warning: in the working copy of '...', LF will be replaced by CRLF` 같은 경고가 여러 줄 나올 수 있어요. Windows의 줄바꿈 방식 안내일 뿐이라 **무시해도 괜찮아요.**

**2. GitHub에 빈 저장소 만들기** — Day 10에서 한 것처럼 GitHub에서 **New repository** → 이름 `day14-list` → **Add a README file(README 추가) 옵션은 끈 채로** → **Create repository**.

**3. 연결하고 올리기** (`내아이디` 는 여러분 GitHub 아이디로)

```bash
git remote add origin https://github.com/내아이디/day14-list.git
git branch -M main
git push -u origin main
```

- `git branch -M main` 은 "지금 브랜치 이름을 **main 으로 확실히 맞추기**"예요. 이미 main 이면 아무 일도 안 해요. (GitHub 안내 화면에도 나오는 줄이에요.)

GitHub 저장소 페이지를 새로고침해서 `src`, `package.json` 등이 보이고 **`node_modules` 는 없으면** 성공!

> 오늘 이 프로젝트를 더 고쳤다면 `git add .` → `git commit -m "fix: 고친 내용"` → `git push` 세 줄이면 돼요.

## 다음 시간 예고

> ⏱ [둘째 날 4교시] 강사 설명 3분

오늘은 버튼만 눌러 봤어요. 다음 시간에는 사용자가 **글자를 입력**하는 폼을 다뤄요. 입력창의 값을 state로 관리하는 **제어 컴포넌트**, 폼 제출, 그리고 여러 컴포넌트가 같은 데이터를 쓰도록 **state 끌어올리기**를 배워 **할 일 목록 앱**을 만듭니다.
