# Day 14. 조건부 렌더링과 목록 — 상품 카드 목록 그리기

> 📅 과정 52일차 · [109일 목차](../../README.md)

> Figma에서 레이어 👁 를 켜고 끄듯, React에서는 **조건**에 따라 요소를 보이거나 숨겨요.
> 그리고 상품 8개를 카드 8장으로 만들 때, 카드를 8번 손으로 쓰지 않고 **배열을 `map`으로 돌려** 한 번에 그려요.
> 오늘은 Day 08과 같은 `products.json` 으로 **상품 카드 목록**을 만듭니다.

> ✍️ **오늘의 약속**: 코드는 복사하지 말고 **직접 쳐 보세요.** 오타가 나고 그걸 고치는 과정이 공부입니다.
> 막히면 `examples/` 폴더의 완성본과 **한 줄씩** 비교해 보세요. (`examples/step6-product-card/` 처럼 Step 번호별 폴더에 그 단계의 `src` 파일이 들어 있어요.)
> 💾 코드를 여러 조각으로 나눠 칠 때, 조각을 다 치기 전에 저장하면 오류 창이 뜰 수 있어요. 마지막 조각까지 치고 저장하면 사라져요.

## 오늘의 목표
- [ ] 삼항 연산자 `? :` 와 `&&` 로 조건에 따라 다른 화면을 그릴 수 있다.
- [ ] 배열을 `map` 으로 JSX 목록으로 바꾸고, 알맞은 `key` 를 붙일 수 있다.
- [ ] `filter` 로 거른 결과를 목록으로 그리고, 결과가 없을 때 안내 문구를 보여 줄 수 있다.

## 오늘 쓰는 말 (용어 사전)
| 용어 | 쉬운 뜻 |
|---|---|
| 조건부 렌더링 (Conditional rendering) | 조건에 따라 **무엇을 그릴지** 고르는 것. Figma 레이어 👁 켜고 끄기 |
| 삼항 연산자 `? :` | `조건 ? A : B` — 둘 중 하나 고르기 (Day 02) |
| `&&` (그리고) | `조건 && A` — 조건이 참일 때만 A. 거짓이면 **아무것도 안 그림** |
| 목록 렌더링 | 배열의 항목마다 같은 모양의 JSX를 그리는 것 |
| `map` | 배열의 값 하나하나를 바꿔 **새 배열**을 만드는 함수 (Day 04) |
| `filter` | 조건을 통과한 값만 남긴 **새 배열**을 만드는 함수 (Day 04) |
| `key` (키) | 목록의 항목마다 붙이는 **이름표.** React가 "어느 항목이 어느 항목인지" 구분하는 데 써요 |
| `id` | 데이터마다 붙은 고유 번호. `products.json` 의 `"id": 1` 같은 것. key 로 가장 좋아요 |
| 형제 (Sibling) | 같은 부모 안에 나란히 있는 요소들 |
| JSON import | `import products from './data/products.json';` — Vite에서는 JSON 파일을 import 로 바로 가져올 수 있어요 |

---

## 준비하기

1. VS Code로 `react-basic` 폴더를 엽니다. 어제 개발 서버는 `Ctrl + C` 로 끕니다.
2. 오늘 프로젝트를 만들고 켭니다. (`Oxlint`, `No`)

```bash
npm create vite@latest day14-list -- --template react
cd day14-list
npm install
npm run dev
```

3. 공통 파일 준비 — 강의 자료의 `docs/shared/` 폴더에 Day 08과 Day 16이 **함께 쓰는** 기준 파일이 있어요. **내용을 바꾸지 말고** 그대로 씁니다. (`products.json` 은 Day 08 폴더의 것이 아니라 **꼭 `docs/shared/products.json`** 을 가져오세요. 사진 주소 한 가지만 달라요 — 아래 💡 참고)
   - `src/App.jsx` 를 열어 내용을 **먼저 전부 지우고 저장** → 그다음 `src/App.css` 삭제 (순서가 바뀌면 App.jsx 가 지워진 App.css 를 찾느라 오류 창이 떠요. App.jsx 를 비운 동안 화면이 하얗게 되는 건 정상이에요. App.jsx 는 Step 1에서 새로 써요)
   - `src/index.css` 는 내용을 모두 지우고, `docs/shared/product-app.css` 의 내용을 **통째로 복사해 붙여 넣기**
   - `src` 안에 `data` 폴더를 만들고, `docs/shared/products.json` 파일을 그 안에 **복사**하기 → `src/data/products.json`
   - `src/components` 폴더 만들기
   - **상품 사진 8장**: `public` 안에 `images` 폴더를 만들고, 강의 자료 `docs/shared/images/` 에서 `shirt.png` `knit.png` `denim.png` `chino.png` `sneakers.png` `loafer.png` `crossbag.png` `tote.png` 8개를 복사 → `public/images/`

```
day14-list/
├─ public/
│  └─ images/           ← docs/shared/images 에서 상품 사진 8장 복사
│     ├─ shirt.png
│     ├─ knit.png
│     └─ ... (8개)
└─ src/
   ├─ components/       ← Step 6에서 ProductCard.jsx
   ├─ data/
   │  └─ products.json  ← docs/shared 에서 복사 (상품 8개)
   ├─ App.jsx
   ├─ index.css         ← docs/shared/product-app.css 내용
   ├─ main.jsx
   └─ utils.js          ← Step 6에서 만들어요
```

`src/data/products.json` 을 열어 보세요. Day 08에서 본 그 데이터예요. 딱 하나, 사진 주소만 앞에 `/` 가 붙었어요(Day 08 `images/shirt.png` → 오늘 `/images/shirt.png`). (**읽기만 하세요.**)

```json
[
  { "id": 1, "name": "린넨 셔츠", "category": "상의", "price": 39000, "image": "/images/shirt.png", "liked": false },
  { "id": 2, "name": "오버핏 니트", "category": "상의", "price": 49000, "image": "...", "liked": false },
  ...
]
```

> 💡 `"image": "/images/shirt.png"` 는 `public/images/shirt.png` 파일을 가리켜요. Day 11에서 배운 것처럼 `public` 안의 파일은 사이트 맨 위(루트) 주소에서 열리니까, 주소에는 `public` 을 빼고 `/` 로 시작해요. Day 08은 `/` 없는 상대 경로를 썼죠? React에서는 Day 17부터 `/products/3` 같은 하위 주소가 생기는데, 상대 경로는 그 주소 기준으로 바뀌어(`/products/images/...`) 사진이 깨져요. 그래서 React 단원은 처음부터 `/` 로 시작하는 경로를 써요.

---

## 1. 조건부 렌더링 — 보이기/숨기기

### 개념 이해
| 하고 싶은 것 | 쓰는 모양 | Figma로 비유 |
|---|---|---|
| 둘 중 **하나**를 그리기 | `{조건 ? <A /> : <B />}` | Variant 둘 중 하나 고르기 |
| 조건이 맞을 때**만** 그리기 | `{조건 && <A />}` | 레이어 👁 켜기/끄기 |

JSX의 `{}` 안에는 `if` 문을 못 쓰지만(Day 11), 이 두 연산자는 **값**이 되는 식이라 쓸 수 있어요.

### ✍️ 따라 치기 — Step 1. 삼항 연산자로 둘 중 하나 보여 주기
`src/App.jsx` 의 내용을 **전부 지우고** 칩니다.

```jsx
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
흰 머리 영역 왼쪽에 `MY SHOP`, 오른쪽에 `민지님, 반가워요!` 가 보여요.

### 🔧 바꿔보기
- `const isLoggedIn = true;` 의 `true` 를 `false` 로 바꾸면? → `로그인해 주세요.` 확인했으면 `true` 로 돌려 두세요.

### ✍️ 따라 치기 — Step 2. && 로 있을 때만 보여 주기
`src/App.jsx` 의 `const isLoggedIn = true;` **바로 아래에** 변수를 하나 추가합니다.

```jsx
  const cartCount = 3;
```

`</header>` **바로 아래에** 한 줄 추가합니다.

```jsx
      </header>
      {cartCount > 0 && <p className="result-count">장바구니에 {cartCount}개 담겨 있어요.</p>}
```

### 🔍 결과 확인
머리 영역 아래에 회색 글씨 `장바구니에 3개 담겨 있어요.` 가 보여요.

### 한 줄씩 뜯어보기
| 코드 | 뜻 |
|---|---|
| `cartCount > 0` | 참/거짓을 만드는 비교식 → `true` |
| `&& <p>...</p>` | 왼쪽이 참이면 `<p>` 를 그리고, 거짓이면 아무것도 안 그려요 |

### 🤔 예상해 보기
`const cartCount = 3;` 의 `3` 을 `0` 으로 바꾸면 화면이 어떻게 될까요? 먼저 적고 확인하세요. (→ 문구가 사라져요)

### 💥 일부러 틀려 보기
`cartCount` 가 `0` 인 채로, `{cartCount > 0 && ...}` 를 `{cartCount && ...}` 로 바꿔 보세요. (`> 0` 을 지우기)

화면에 엉뚱한 **`0`** 이 찍혀요! 오류 메시지도 없어요.
`&&` 는 왼쪽이 거짓 같은 값이면 **왼쪽 값 자체**를 돌려줘요. `false` 는 React가 안 그리지만 **숫자 `0` 은 그대로 그려요.** 그래서 `&&` 왼쪽에는 **꼭 참/거짓이 나오는 비교식**(`cartCount > 0`)을 쓰세요. (react.dev 공식 문서도 같은 주의를 줘요.)
다시 `{cartCount > 0 && ...}` 로 고치고, `0` 을 `3` 으로 돌려 두세요.

---

## 2. 목록 렌더링 — map과 key

### 개념 이해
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
`src/App.jsx` 의 `const cartCount = 3;` **바로 아래에** 배열을 만듭니다.

```jsx
  const categories = ['상의', '하의', '신발', '가방'];
```

`{cartCount > 0 && ...}` 줄 **바로 아래에** 칩니다.

```jsx
      <nav className="filters">
        {categories.map((category) => (
          <button className="filter-btn" type="button">
            {category}
          </button>
        ))}
      </nav>
```

### 🔍 결과 확인
동그란 버튼 4개 `상의` `하의` `신발` `가방` 이 나란히 보여요. 그런데 **F12 → Console** 을 보면 빨간 글씨가 있어요.

```
Each child in a list should have a unique "key" prop.

Check the render method of `App`. See https://react.dev/link/warning-keys for more information.
```

"목록의 항목마다 겹치지 않는 `key` 가 있어야 해요" 라는 뜻이에요. 화면은 나오지만, 고쳐야 할 문제예요. Step 4에서 고쳐요.

### 한 줄씩 뜯어보기
| 코드 | 뜻 |
|---|---|
| `categories.map((category) => (...))` | 배열 값 하나하나를 `category` 라는 이름으로 받아 JSX로 바꾸기 |
| `=> (` ... `)` | 화살표 함수가 **소괄호**로 JSX를 바로 돌려줘요 (여러 줄이라 괄호로 감쌈) |
| `))}` | 안쪽 `)` 는 JSX 감싼 괄호, 바깥 `)` 는 `map(` 의 괄호, `}` 는 JSX 중괄호 닫기 |

### ✍️ 따라 치기 — Step 4. key 붙이기
`map` 안의 `<button` 에 `key={category}` 를 추가합니다.

```jsx
          <button key={category} className="filter-btn" type="button">
```

### 🔍 결과 확인
화면은 똑같고, 저장 후 **새로고침**(F5)하면 콘솔의 key 경고가 사라져요.

### 💡 key는 왜 필요할까?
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

### ✍️ 따라 치기 — Step 5. 상품 데이터를 목록으로 그리기
1. `src/App.jsx` **맨 위 첫 줄**에 import 를 추가합니다.

```jsx
import products from './data/products.json';
```

2. 연습용 줄을 정리합니다. `const isLoggedIn = true;`, `const cartCount = 3;` 두 줄, `<p>{isLoggedIn ? ...}</p>` 줄, `{cartCount > 0 && ...}` 줄을 **지워요.** (`<header>` 안에는 `<h1>MY SHOP</h1>` 만 남아요.)
3. `</nav>` **바로 아래에** 상품 목록을 칩니다.

```jsx
      <ul className="product-list">
        {products.map((product) => (
          <li key={product.id} className="product-card">
            {product.name}
          </li>
        ))}
      </ul>
```

### 🔍 결과 확인
흰 상자 8개에 `린넨 셔츠`, `오버핏 니트`, … `캔버스 토트백` 이름이 보여요. 콘솔에 key 경고가 없어요.

### 💡 왜 이렇게 쓸까?
상품이 8개든 800개든 코드는 **이 6줄 그대로**예요. 데이터(`products.json`)만 바뀌면 화면이 따라와요.

### ✍️ 따라 치기 — Step 6. ProductCard 컴포넌트로 나누기
Day 08의 `createProductCard(product)` 함수를 React **컴포넌트**로 만들어요. 화면 구조와 클래스 이름은 `docs/shared/product-app-markup.html` 과 **똑같이** 씁니다.

1. `src/utils.js` 파일을 새로 만들고 칩니다. Day 08의 `utils.js` 와 같은 가격 도구예요.

```js
export const formatPrice = (price) => `${price.toLocaleString('ko-KR')}원`;
```

2. `src/components/ProductCard.jsx` 를 새로 만들고, 먼저 위쪽 부분을 칩니다.

```jsx
import { formatPrice } from '../utils.js';

function ProductCard({ product }) {
  return (
    <li className="product-card">
      <img className="product-image" src={product.image} alt={product.name} />
```

**바로 아래에** 정보 영역을 칩니다.

```jsx
      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <h2 className="product-name">{product.name}</h2>
        <p className="product-price">{formatPrice(product.price)}</p>
      </div>
```

**바로 아래에** 하트 버튼과 마무리를 칩니다.

```jsx
      <button className="like-btn" type="button" aria-label="좋아요">
        {product.liked ? '♥' : '♡'}
      </button>
    </li>
  );
}

export default ProductCard;
```

3. `src/App.jsx` 맨 위 `import products ...` **아래에** 한 줄 추가합니다.

```jsx
import ProductCard from './components/ProductCard.jsx';
```

4. `src/App.jsx` 의 `<ul className="product-list">` 안을 아래로 바꿉니다.

```jsx
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
```

### 🔍 결과 확인
Day 08 앱과 똑같은 **상품 카드 8장**이 보여요. 사진, 카테고리(작은 회색 글씨), 이름, `39,000원` 같은 가격, 오른쪽 위 하트 `♡`. (하트는 아직 눌러도 안 바뀌어요. Day 16에서!)

### 한 줄씩 뜯어보기
| 코드 | 뜻 |
|---|---|
| `{ product }` | 상품 객체 하나를 통째로 `product` 라는 prop 으로 받기 |
| `'../utils.js'` | `../` = 한 폴더 **위로**. `components` 에서 `src` 로 올라가 `utils.js` |
| `import { formatPrice }` | 이름 있는 export 는 중괄호로 가져와요 (Day 07) |
| `aria-label="좋아요"` | 화면 낭독기용 이름. `aria-*` 는 HTML처럼 하이픈 그대로 써요 |
| `<ProductCard key={product.id} product={product} />` | key 는 이제 map 의 바깥 태그인 **ProductCard** 에 붙여요 |

### 🔧 바꿔보기
- `src/data/products.json` 에서 `"id": 1` 상품의 `"liked": false` 를 `true` 로 바꾸고 저장해 보세요. 린넨 셔츠의 하트가 `♥` 로 바뀌죠? 확인했으면 `false` 로 돌려 두세요. (공통 데이터라 원래대로!)

---

## 4. 거르고, 세고, 없으면 알려 주기

### 개념 이해
Day 08의 순서를 떠올려 보세요: **상태** → `getVisibleProducts()` 로 **거르기** → **그리기**. React에서도 똑같은데, `render()` 를 부르는 대신 state를 바꾸면 돼요.

```
selectedCategory (state)  →  products.filter(...)  →  visibleProducts  →  map 으로 그리기
     '신발'                     신발만 남기기              2개                카드 2장
```

### ✍️ 따라 치기 — Step 7. 카테고리 버튼으로 거르기
1. `src/App.jsx` **맨 위 첫 줄**에 `useState` import 를 추가합니다.

```jsx
import { useState } from 'react';
```

2. `function App() {` 안의 `const categories = [...]` 줄을 **지우고**, `function App() {` **바로 위**(함수 밖)에 `'전체'` 가 들어간 배열을 새로 만듭니다.

```jsx
const categories = ['전체', '상의', '하의', '신발', '가방'];

function App() {
```

3. `function App() {` **바로 아래에** state 와 거른 목록을 만듭니다.

```jsx
  const [selectedCategory, setSelectedCategory] = useState('전체');

  const visibleProducts = products.filter(
    (product) => selectedCategory === '전체' || product.category === selectedCategory
  );
```

4. `<nav className="filters">` 안의 `<button ...>` 을 아래로 바꿉니다. (`className` 과 `onClick` 이 바뀌어요.)

```jsx
          <button
            key={category}
            className={category === selectedCategory ? 'filter-btn is-active' : 'filter-btn'}
            type="button"
            onClick={() => setSelectedCategory(category)}
          >
```

5. `<ul className="product-list">` 안의 `products.map` 을 `visibleProducts.map` 으로 바꿉니다.

```jsx
        {visibleProducts.map((product) => (
```

### 🤔 예상해 보기
`신발` 버튼을 누르면 카드가 몇 장 남을까요? `products.json` 을 보고 먼저 세어 보세요.

### 🔍 결과 확인
처음엔 `전체` 버튼이 검게 칠해져 있고 카드 8장. `신발` 을 누르면 `신발` 버튼이 검게 바뀌고 **캔버스 스니커즈, 레더 로퍼** 2장만 남아요. `전체` 를 누르면 다시 8장.

### 한 줄씩 뜯어보기
| 코드 | 뜻 |
|---|---|
| `selectedCategory === '전체' \|\| product.category === selectedCategory` | "전체를 골랐거나, 카테고리가 같으면" 남기기. Day 08의 `matchCategory` 와 같아요 |
| `category === selectedCategory ? 'filter-btn is-active' : 'filter-btn'` | 고른 버튼에만 `is-active`. Day 08의 `classList.toggle('is-active', ...)` 대신 |
| `onClick={() => setSelectedCategory(category)}` | 누른 버튼의 카테고리 이름으로 state 바꾸기 |

### 💡 왜 visibleProducts 는 state가 아닐까?
`visibleProducts` 는 `products` 와 `selectedCategory` 만 있으면 **언제든 계산**할 수 있어요. 계산할 수 있는 값을 state로 또 만들면 둘이 어긋날 수 있어요. 그래서 **바뀌는 원인만 state**, 나머지는 그릴 때마다 계산해요. App 이 다시 그려질 때마다 이 줄이 다시 실행되니 항상 최신이에요.

### ✍️ 따라 치기 — Step 8. 결과 개수와 빈 목록 메시지
`src/App.jsx` 의 `</nav>` **바로 아래에** 개수 줄을 추가합니다.

```jsx
      </nav>

      <p className="result-count">{visibleProducts.length}개 상품</p>
```

`</ul>` **바로 아래에** 빈 목록 메시지를 추가합니다.

```jsx
      </ul>

      {visibleProducts.length === 0 && <p className="empty">조건에 맞는 상품이 없어요.</p>}
```

### 🔍 결과 확인
`전체` → `8개 상품`, `가방` → `2개 상품`. 지금 데이터는 모든 카테고리에 상품이 있어서 빈 메시지는 아직 안 보여요.

### 🔧 바꿔보기
- Step 7에서 만든 `const categories = [...]` 배열 맨 끝에 `'모자'` 를 추가해 보세요. (`['전체', '상의', '하의', '신발', '가방', '모자']`) `모자` 버튼을 누르면 어떻게 될까요? → `0개 상품` 과 `조건에 맞는 상품이 없어요.` 확인했으면 `'모자'` 를 지워 두세요.
- Step 8의 `{visibleProducts.length}개 상품` 을 `총 {visibleProducts.length}개` 로 바꿔 보세요.

---

## 실습 과제

### 기본 과제 — 상품 카드 목록 꾸미기
강의 자료 `exercises/` 폴더를 VS Code로 열고, 터미널에서 `npm install` → `npm run dev`.
데이터(`src/data/products.json`), 상품 사진(`public/images/` 8장), 공통 CSS(`src/index.css`), `src/utils.js` 는 준비돼 있어요. `src/components/ProductCard.jsx` 와 `src/App.jsx` 의 **TODO** 를 번호 순서대로 채우세요. (추가 스타일 `.badge` 는 `src/App.css` 에 있어요.)

할 일 요약:
1. `ProductCard.jsx`: 가격을 `formatPrice` 로 `39,000원` 처럼
2. `ProductCard.jsx`: 50,000원 이상이면 `무료배송` 딱지 (`&&`)
3. `ProductCard.jsx`: `liked` 에 따라 `♥` / `♡` (삼항)
4. `App.jsx`: `visibleProducts.map` 으로 `<ProductCard key=... product=... />` 그리기
5. `App.jsx`: `onlyCheap` state로 "5만 원 이하만" 버튼 토글 + 거르기 + 버튼 `is-active`
6. `App.jsx`: `N개 상품` 개수와, 0개일 때만 빈 목록 메시지

### 도전 과제 — 카테고리별로 묶어 보기
`exercises/challenge.md` 를 읽고 직접 설계해 보세요. (힌트만 있어요!)
- 카테고리마다 제목 + 그 카테고리 상품 카드 → **map 안에 map**
- key 경고 0개

정답은 `solutions/` 폴더에 있어요(`npm install` → `npm run dev`). **먼저 스스로 끝까지 해 본 다음** 비교하세요.

---

## 자주 나는 오류

| 증상 (실제 메시지) | 원인 | 해결 |
|---|---|---|
| 콘솔: `Each child in a list should have a unique "key" prop.` | map 으로 만든 바깥 태그에 key 가 없음 | `key={product.id}` 처럼 붙이기 (안쪽 태그가 아니라 **바깥**) |
| 화면에 뜬금없는 `0` | `{count && ...}` 처럼 `&&` 왼쪽이 숫자 | `{count > 0 && ...}` |
| 목록이 하나도 안 나옴, 오류 없음 | `map(...)` 결과를 `{}` 안에 안 넣음, 또는 `=> {` 로 쓰고 `return` 을 빠뜨림 | `=> (` 로 바로 돌려주거나, `{ return (...); }` |
| 화면 오류 창: `Failed to resolve import "./data/products.json" from "src/App.jsx". Does the file exist?` | `products.json` 위치·이름이 다름 | `src/data/products.json` 에 있는지 확인 |
| 카드에 사진이 안 나오고 상품 이름(`alt` 글자)이나 깨진 그림 표시만 보임. F12 → **Network** 탭을 열고 새로고침 → 그 사진 이름을 눌러 응답(Response)을 보면 사진 대신 `<!doctype html>` 로 시작하는 글자가 와 있어요. (없는 파일을 물으면 Vite 개발 서버가 `index.html` 을 대신 보내요. 그래서 404 대신 이렇게 보여요) | 사진이 `public/images/` 가 아닌 곳에 있거나(예: `src/images/`), 파일 이름이 다름 | `public/images/` 안에 `docs/shared/images/` 의 8개 파일이 **같은 이름**(`shirt.png` 등)으로 있는지 확인 |
| 화면이 하얗고 콘솔: `Uncaught TypeError: Cannot read properties of undefined (reading 'image')` | `<ProductCard />` 에 `product` prop 을 안 넘김 | `product={product}` |
| 카테고리 버튼이 다 같은 모양 | `className` 조건에서 이름 오타 (`selectedCategory` 등) | 철자 확인 |

## 오늘의 체크리스트
- [ ] 둘 중 하나는 `? :`, 있을 때만은 `&&` 로 쓸 수 있다
- [ ] `&&` 왼쪽에 숫자를 두면 `0` 이 찍힐 수 있다는 걸 안다
- [ ] `배열.map((item) => <태그 key={...}>...</태그>)` 를 쓸 수 있다
- [ ] key 로 index 대신 데이터의 `id` 를 쓰는 이유를 말할 수 있다
- [ ] state 로 거르기 조건만 두고, 보여 줄 목록은 `filter` 로 계산할 수 있다

---

## 오늘 작업 커밋하기

React 단원에서는 **프로젝트 폴더 하나 = Git 저장소 하나**예요. 오늘 만든 `day14-list` 폴더를 저장소로 만들어 GitHub에 올립니다. (`react-basic` 폴더는 프로젝트를 모아 두는 상자일 뿐이라 **여기서는 `git init` 을 하지 않아요.**)

먼저 `day14-list/.gitignore` 파일을 열어 보세요. Vite가 만들어 준 이 파일에 이미 `node_modules` 와 `dist` 줄이 들어 있어요. 그래서 크고 무거운 `node_modules` 폴더는 **Git에 올라가지 않아요.** (다른 컴퓨터에서는 `npm install` 로 다시 받으면 되니까요.)

> 커밋 메시지는 Day 11에서 정한 약속대로 `feat:`(기능 추가), `fix:`(고침), `style:`(모양), `docs:`(문서) 이름표로 시작해요.

**1. 저장소 만들고 첫 커밋** — 개발 서버 터미널은 그대로 두고 **새 터미널**(`+`)을 엽니다. 새 터미널은 VS Code로 연 폴더인 `react-basic` 에서 열려요. **먼저 프로젝트 폴더로 들어갑니다.**

```bash
cd day14-list
git init
git add .
git commit -m "feat: 조건부 렌더링과 map으로 상품 카드 목록"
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
오늘은 버튼만 눌러 봤어요. 다음 시간에는 사용자가 **글자를 입력**하는 폼을 다뤄요. 입력창의 값을 state로 관리하는 **제어 컴포넌트**, 폼 제출, 그리고 여러 컴포넌트가 같은 데이터를 쓰도록 **state 끌어올리기**를 배워 **할 일 목록 앱**을 만듭니다.
