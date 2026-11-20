# React 실습 — 상품 앱 기능 늘리기

> 📅 과정 111~112일차 · [218일 목차](../../README.md)

> 🤖 **AI 사용**: 🔴 따라 치기·실습 과제는 **AI 없이** · 🟡 막히면 "정답 코드 말고 **힌트만** 줘"로 묻기 · 🟢 도전 과제는 AI를 써도 돼요. 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 내 것이에요 ([왜?](../../00-web/w01-start/README.md#ai를-쓰는-규칙))

> ⏱ **수업 시간**(예정): 이 회차는 **이틀**이에요(하루 4교시, 교시마다 수업 50분 + 쉬는 시간 10분). 강사 설명 총 84분 · 훈련생 실습 총 316분 = 수업 400분. 어느 날 몇 교시에 하는지는 절 제목 아래 `[첫날 N교시]` 를 보세요. 늦어져도 괜찮아요 — 기본 과제까지가 목표예요

> 어제 Day 08 상품 앱을 React로 다시 만들었죠? 오늘은 그 `my-shop` 에 쇼핑몰이라면 꼭 있는 기능 세 가지, **가격 정렬 · 가격 범위 · 장바구니 담기**를 직접 붙여요.
> Figma로 치면 완성된 화면에 **필터 드롭다운, 슬라이더, 장바구니 배지**를 추가하는 작업이에요. 새 문법은 거의 없고, Day 13~16에서 배운 것을 **조합**하는 연습이에요.

> ✍️ **오늘의 약속**: 코드는 복사하지 말고 **직접 쳐 보세요.** 오타가 나고 그걸 고치는 과정이 공부입니다.
> 막히면 `examples/` 폴더의 완성본과 **한 줄씩** 비교해 보세요. 파일 안의 `===== Step 번호. 제목 =====` 주석이 이 문서의 Step과 같아요.
> 💾 코드를 여러 조각으로 나눠 칠 때, 조각을 다 치기 전에 저장하면 오류 창이 뜰 수 있어요. 마지막 조각까지 치고 저장하면 사라져요.
> 📘 오늘은 새 TypeScript 표기 없이 Day 11~16에서 배운 것(`type`, `useState<타입>`, 함수 props 타입, 좁히기, `?.`·`??`)을 **적용**해요. 헷갈리면 [실무 TS 읽기 사전](../../docs/shared/ts-reading.md) 을 펼쳐 보세요.

## 오늘의 목표

> ⏱ [첫날 1교시] 강사 설명 3분

- [ ] `<select>` 와 `<input type="range">` 를 제어 컴포넌트로 만들어 목록을 정렬하고 거를 수 있다.
- [ ] `CartItem` 타입(`{ id, quantity }`)의 배열 state(`useState<CartItem[]>([])`)로 장바구니 담기를 만들고, 개수·금액을 **계산값**으로 보여 줄 수 있다.
- [ ] 연습용 브랜치에서 작업하고 커밋한 뒤 `main` 으로 돌아올 수 있다.

## 오늘 쓰는 말 (용어 사전)

> ⏱ [첫날 1교시] 강사 설명 5분

| 용어 | 쉬운 뜻 |
|---|---|
| `<select>` / `<option>` | 펼쳐서 하나를 고르는 **드롭다운**. Figma의 Dropdown 컴포넌트 |
| `<input type="range">` | 손잡이를 밀어 숫자를 고르는 **슬라이더**. `min`(최소), `max`(최대), `step`(한 칸 크기) |
| `sort` (소트) | 배열을 순서대로 다시 늘어놓는 함수. **원래 배열을 바꿔 버려요** |
| 비교 함수 `(a, b) => a.price - b.price` | `sort` 에게 "둘 중 누가 앞인지" 알려 주는 함수. 결과가 음수면 `a` 가 앞 |
| 복사 `[...배열]` | 같은 내용의 **새 배열** (Day 04·15) |
| 장바구니 항목 `{ id, quantity }` | "몇 번 상품을 몇 개" 담았는지. `quantity`(퀀티티) = 수량 |
| 계산값 | state로 **계산해서** 얻는 값. 오늘은 장바구니 개수·금액 (React 복습 ①) |
| 브랜치 (Branch) | 원본(`main`)을 건드리지 않고 작업하는 **갈래** (Day 27) |
| `git switch -c 이름` | 새 브랜치를 만들고 그리로 옮겨 가기 (Day 27) |
| `type CartItem = { id: number; quantity: number };` | 장바구니 항목 하나의 **모양**에 이름 붙이기 (Day 12의 `type`) |
| `Product \| undefined` | `find` 가 돌려주는 값의 타입. "찾았으면 Product, 못 찾았으면 undefined" |
| 좁히기 (Narrowing) | `if (product)` 처럼 **있는지 확인한 뒤** 쓰면, 그 안에서는 TypeScript 가 `product` 를 `Product` 로 봐 줘요 (Day 16의 `Product \| null` 과 같은 방법) |

---

## 준비하기

> ⏱ [첫날 1교시] 강사 설명 총 4분 · 훈련생 실습 총 8분 (합계 12분)

오늘은 **어제 만든 `my-shop` 을 그대로** 써요. 그런데 내일(Day 17)은 `my-shop` 을 **Day 16 따라 치기 최종본 그대로** 이어서 써야 해요. 그래서 오늘 작업은 **연습용 브랜치**에서 하고, 끝나면 `main` 으로 돌아와요. (Step 1에서 해요)

1. VS Code **File → Open Folder…** 로 `react-basic/my-shop` 폴더를 엽니다.
   - Day 16을 다 못 끝냈거나 코드가 많이 다르다면: `my-shop` 의 `src` 폴더를 지우고 강의 자료 `04-react-advanced/day17-router/examples/start/src` 폴더를 복사해 넣으세요. `public/products.json` 과 `public/images/`(8장)도 없으면 같은 `start/public/` 에서 복사해요. 그다음 `git add .` → `git commit -m "fix: Day 16 최종본으로 맞추기"` → `git push`
2. 터미널에서 개발 서버를 켭니다.

```bash
npm run dev
```

3. `http://localhost:5173/` 에 상품 카드 8장과 `8개 상품` 이 보이면 준비 끝!

```
my-shop/
├─ public/            images/ (8장), products.json
└─ src/
   ├─ components/ProductCard.tsx   ← Step 7에서 담기 버튼
   ├─ App.tsx                      ← 오늘 대부분 여기
   ├─ index.css                    공통 앱 스타일 (그대로 둬요)
   ├─ practice.css                 ← Step 1에서 새로 만들어요
   ├─ main.tsx
   ├─ types.ts                     Category, Product (그대로 둬요)
   └─ utils.ts                     formatPrice
```

---

> 🔴 여기부터 실습 과제까지 **따라 치기는 AI 없이** · 막히면 🟡 "정답 말고 **힌트만** 줘"

## 1. 연습용 브랜치에서 시작하기

> ⏱ [첫날 1~2교시] 강사 설명 총 8분 · 훈련생 실습 총 37분 (합계 45분)

### 개념 이해

⏱ 강사 설명 3분

Day 27에서 배운 브랜치를 떠올려 보세요. Figma로 치면 원본 파일을 **Duplicate 해서 실험용 사본**에서 작업하는 것과 같아요. 실험이 끝나면 원본(`main`)으로 돌아가고, 실험한 내용은 사본(브랜치)에 그대로 남아 있어요.

```
main ──●── (Day 16 최종본) ─────────────────────▶ 내일 Day 17은 여기서 시작
        \
         └──●──●──●  practice/shop-plus (오늘 작업)
```

### ✍️ 따라 치기 — Step 1. 연습용 브랜치와 스타일 파일 만들기

⏱ 훈련생 실습 34분

① 개발 서버 터미널은 그대로 두고 **새 터미널**(`+`)을 열어, 먼저 상태를 확인합니다.

```bash
git status
```

`nothing to commit, working tree clean` 이 나오면 OK. 고친 파일이 남아 있다고 나오면 `git add .` → `git commit -m "fix: Day 16 마무리"` 로 먼저 커밋하세요.

② 연습용 브랜치를 만들고 옮겨 갑니다.

```bash
git switch -c practice/shop-plus
```

③ `src` 폴더에 `practice.css` 파일을 새로 만들고 칩니다. (오늘 더할 모양은 여기에만 써요. `index.css` 는 공통 파일이라 그대로 둬요.)

```css
.cart-summary {
  margin: 0;
  font-size: 14px;
  font-weight: 700;
}

.options {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px;
  padding: 12px 24px 0;
  font-size: 14px;
  color: #6e6e73;
}
```

이어서 아래에 칩니다.

```css
.sort-select {
  padding: 8px 12px;
  border: 1px solid #d2d2d7;
  border-radius: 8px;
  background: #ffffff;
  font-size: 14px;
}

.price-range {
  display: flex;
  align-items: center;
  gap: 8px;
}
```

이어서 아래에 칩니다.

```css
.cart-btn {
  margin-top: 10px;
  padding: 6px 12px;
  border: 1px solid #0071e3;
  border-radius: 999px;
  background: #ffffff;
  color: #0071e3;
  font-size: 13px;
  cursor: pointer;
}
```

④ `src/App.tsx` 맨 위 import 줄들 중 `import ProductCard ...` **바로 아래에** 한 줄 추가합니다.

```tsx
import './practice.css';
```

### 🔍 결과 확인

⏱ 훈련생 실습 3분

- 터미널에 `Switched to a new branch 'practice/shop-plus'` 가 보였어요.
- `git branch` 를 치면 `* practice/shop-plus` 에 별표가 있어요. (지금 위치)
- 화면은 **그대로**예요. 아직 이 CSS를 쓰는 class가 없으니까요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 5분

| 코드 | 뜻 |
|---|---|
| `git switch -c practice/shop-plus` | `practice/shop-plus` 브랜치를 **만들고**(`-c`) 그리로 옮겨 가기 |
| `import './practice.css';` | CSS 파일은 이름 없이 import 만 하면 화면 전체에 적용돼요 (Day 11 `index.css` 와 같아요) |

---

## 2. 가격 정렬 — select

> ⏱ [첫날 2~3교시] 강사 설명 총 15분 · 훈련생 실습 총 41분 (합계 56분)

### 개념 이해

⏱ 강사 설명 6분

Day 16 도전 과제에 있던 정렬을 오늘은 **함께** 만들어요. `<select>` 도 Day 15의 입력창처럼 **`value` + `onChange`** 로 state와 연결해요.

| 입력 요소 | 지금 값 | 바뀔 때 |
|---|---|---|
| `<input type="text">` (Day 15) | `value={text}` | `onChange={(event) => setText(event.target.value)}` |
| `<select>` (오늘) | `value={sortOrder}` | `onChange={(event) => setSortOrder(event.target.value)}` |

고른 `<option>` 의 **`value` 글자**가 `event.target.value` 로 들어와요. 화면에 보이는 글자(`낮은 가격 순`)가 아니라 `value="low"` 의 `'low'` 예요.

### ✍️ 따라 치기 — Step 2. 정렬 select 만들기

⏱ 훈련생 실습 14분

① `src/App.tsx` 의 `const [error, setError] = useState('');` **바로 아래에** state를 추가합니다. 처음값 `'default'` 가 글자라서 `sortOrder` 는 저절로 `string` 이에요(추론). `<타입>` 을 적지 않아도 돼요.

```tsx
  const [sortOrder, setSortOrder] = useState('default');
```

② return 안의 `</nav>` **바로 아래에** 옵션 줄과 select를 칩니다.

```tsx
      <div className="options">
        <select
          className="sort-select"
          value={sortOrder}
          onChange={(event) => setSortOrder(event.target.value)}
        >
          <option value="default">기본 순</option>
          <option value="low">낮은 가격 순</option>
          <option value="high">높은 가격 순</option>
        </select>
      </div>
```

### 🔍 결과 확인

⏱ 훈련생 실습 3분

카테고리 버튼 아래에 `기본 순` 드롭다운이 생겨요. 다른 항목을 골라도 **목록은 아직 그대로**예요. state만 바뀌고, 그 state로 목록을 정렬하는 코드는 아직 없으니까요.

### 💥 일부러 틀려 보기 — HTML처럼 `selected` 를 쓰면

⏱ 훈련생 실습 5분

HTML에서는 처음 고를 항목에 `selected` 를 붙였죠. `<option value="low">` 를 `<option value="low" selected>` 로 바꾸고 저장한 뒤 F12 → Console을 보세요.

```
Use the `defaultValue` or `value` props on <select> instead of setting `selected` on <option>.
```
"`<option>` 에 `selected` 를 붙이지 말고 `<select>` 의 `value`(또는 `defaultValue`)를 쓰세요"라는 뜻이에요. React에서는 **어떤 항목이 골라져 있는지를 `<select value={...}>` 하나가 정해요.** 처음 값을 바꾸고 싶으면 `useState('low')` 처럼 state의 처음 값을 바꾸면 돼요. `selected` 를 지워 두세요. (react.dev `<select>` 문서: HTML과 달리 `<option>` 의 `selected` 는 지원하지 않아요)

### ✍️ 따라 치기 — Step 3. 정렬된 목록 그리기

⏱ 훈련생 실습 10분

① `const visibleProducts = products.filter(...);` 덩어리 **바로 아래에** 칩니다.

```tsx
  let sortedProducts = visibleProducts;
  if (sortOrder === 'low') {
    sortedProducts = [...visibleProducts].sort((a, b) => a.price - b.price);
  } else if (sortOrder === 'high') {
    sortedProducts = [...visibleProducts].sort((a, b) => b.price - a.price);
  }
```

② return 안 `<ul className="product-list">` 의 `visibleProducts.map(` 을 `sortedProducts.map(` 으로 바꿉니다.

```tsx
        {sortedProducts.map((product) => (
```

### 🤔 예상해 보기

⏱ 훈련생 실습 2분

`낮은 가격 순` 을 고르면 **맨 앞 카드**와 **맨 뒤 카드**는 무엇일까요? `products.json` 의 가격을 보고 먼저 적어 보세요.

### 🔍 결과 확인

⏱ 훈련생 실습 3분

- `낮은 가격 순` → `캔버스 토트백 29,000원` 이 맨 앞, `레더 로퍼 89,000원` 이 맨 뒤
- `높은 가격 순` → 거꾸로. `기본 순` → 처음 순서(린넨 셔츠부터)
- `가방` 버튼을 누른 채 `높은 가격 순` → `미니 크로스백` → `캔버스 토트백`. 거르기와 정렬이 **함께** 돼요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 6분

| 코드 | 뜻 |
|---|---|
| `let sortedProducts = visibleProducts;` | 기본 순이면 거른 목록 그대로. 바뀔 수 있어서 `let` |
| `[...visibleProducts]` | 거른 목록의 **복사본**. `sort` 가 원래 배열을 바꾸지 않게 해요 |
| `.sort((a, b) => a.price - b.price)` | `a` 가 더 싸면 결과가 음수 → `a` 가 앞으로 = **낮은 가격 순** |
| `b.price - a.price` | 거꾸로 = **높은 가격 순** |

### 💡 왜 복사부터 할까?

⏱ 강사 설명 3분

`visibleProducts` 는 매번 `filter` 로 새로 만든 배열이라 지금은 복사 없이 `sort` 해도 화면은 맞게 나와요. 그래도 **복사부터 하는 습관**을 들여요. `products.sort(...)` 처럼 **state 배열에 바로** `sort` 를 쓰면 state를 직접 고치게 되거든요. "state 배열은 새로 만들어 바꾼다"(Day 15)는 규칙을 지키는 가장 쉬운 방법이에요.

### 🔧 바꿔보기

⏱ 훈련생 실습 4분

- Step 2의 `useState('default')` 를 `useState('high')` 로 바꾸고 새로고침(F5) 해 보세요. 처음부터 `높은 가격 순` 이 골라져 있고 로퍼가 맨 앞이에요. 확인했으면 `'default'` 로 돌려 두세요.

---

## 3. 가격 범위 — range 슬라이더

> ⏱ [첫날 3~4교시] 강사 설명 총 12분 · 훈련생 실습 총 33분 (합계 45분)

### 개념 이해

⏱ 강사 설명 3분

"5만 원 이하만 보기" 같은 조건을 슬라이더로 만들어요. 슬라이더도 제어 컴포넌트예요. 다만 **`event.target.value` 는 숫자처럼 보여도 글자(`'50000'`)** 라서 `Number()` 로 바꿔서 state에 넣어요. (React 복습 ① Step 4와 같은 이유)

```
최대 50,000원  ●━━━━━━━━○──────────
                20,000          100,000   (한 칸 = 10,000)
```

### ✍️ 따라 치기 — Step 4. 가격 범위 슬라이더 만들기

⏱ 훈련생 실습 14분

① `const [sortOrder, ...]` **바로 아래에** state를 추가합니다. 처음엔 가장 큰 값이라 모든 상품이 보여요.

```tsx
  const [maxPrice, setMaxPrice] = useState(100000);
```

② `src/App.tsx` 맨 위 import 줄들 중 `import ProductCard ...` **바로 아래에** 가격 도구를 가져옵니다. (`./practice.css` import 보다 위)

```tsx
import { formatPrice } from './utils.ts';
```

③ return 안의 `</select>` **바로 아래에**(`</div>` 위) 슬라이더를 칩니다.

```tsx
        <label className="price-range">
          최대 {formatPrice(maxPrice)}
          <input
            type="range"
            min="20000"
            max="100000"
            step="10000"
            value={maxPrice}
            onChange={(event) => setMaxPrice(Number(event.target.value))}
          />
        </label>
```

### 🔍 결과 확인

⏱ 훈련생 실습 3분

드롭다운 오른쪽에 `최대 100,000원` 과 슬라이더가 보여요. 손잡이를 왼쪽으로 밀면 글자가 `90,000원` → `80,000원` … 으로 **10,000원씩** 바뀌어요. 목록은 아직 그대로예요. (Step 5에서 연결해요)

### 한 줄씩 뜯어보기

⏱ 강사 설명 6분

| 코드 | 뜻 |
|---|---|
| `min="20000" max="100000"` | 손잡이가 움직이는 범위 (가장 싼 상품이 29,000원이라 2만 원부터) |
| `step="10000"` | 한 칸에 10,000씩 |
| `Number(event.target.value)` | `'90000'` → `90000`. state에는 **숫자**로 넣어 두면 비교·표시가 편해요. `useState(100000)` 이라 `maxPrice` 는 `number` 라서, `Number()` 를 빼면 `npm run build` 가 `Argument of type 'string' is not assignable to parameter of type 'SetStateAction<number>'.` 로 알려 줘요 |
| `<label>` 로 감싸기 | 글자와 슬라이더를 한 묶음으로. 글자를 눌러도 슬라이더가 선택돼요 |

### ✍️ 따라 치기 — Step 5. 가격 조건 더하기

⏱ 훈련생 실습 7분

`products.filter(...)` 안을 고칩니다. `const matchSearch = ...` **바로 아래에** 한 줄을 추가하고, `return` 줄에 `&& matchPrice` 를 붙여요.

```tsx
    const matchSearch = product.name.includes(searchText.trim());
    const matchPrice = product.price <= maxPrice;          // ← 새로 추가
    return matchCategory && matchSearch && matchPrice;     // ← && matchPrice 추가
```

### 🤔 예상해 보기

⏱ 훈련생 실습 2분

슬라이더를 `최대 50,000원` 에 두면 몇 개 상품이 남을까요? 그 상태에서 `낮은 가격 순` 을 고르면 맨 뒤 카드는?

### 🔍 결과 확인

⏱ 훈련생 실습 3분

- `최대 50,000원` → `5개 상품` (린넨 셔츠, 오버핏 니트, 코튼 치노 팬츠, 미니 크로스백, 캔버스 토트백)
- 그 상태로 `낮은 가격 순` → 맨 뒤는 `오버핏 니트 49,000원`
- `최대 20,000원` → `0개 상품` 과 `조건에 맞는 상품이 없어요.` (Day 16의 빈 문구가 그대로 동작해요)

### 💡 왜 이렇게 쓸까?

⏱ 강사 설명 3분

검색·카테고리·가격 세 조건이 **한 `filter` 안에서 `&&` 로** 묶여 있어요. 조건이 늘어도 `const matchXxx = ...;` 한 줄과 `&& matchXxx` 만 더하면 돼요. 화면에 보이는 목록은 **언제나 state로 계산**하니까, 어떤 순서로 버튼을 눌러도 결과가 맞아요.

### 🔧 바꿔보기

⏱ 훈련생 실습 4분

- 슬라이더의 `step="10000"` 을 `step="5000"` 으로 바꿔 보세요. 손잡이가 5,000원씩 움직여요. 확인했으면 `"10000"` 으로 돌려 두세요.

---

## 4. 장바구니 담기

> ⏱ [첫날 4교시~둘째 날 2교시] 강사 설명 총 26분 · 훈련생 실습 총 71분 (합계 97분)

### 개념 이해

⏱ 강사 설명 3분

장바구니에는 "**몇 번 상품을 몇 개**" 담았는지만 기억하면 돼요. 상품 이름·가격은 이미 `products` 에 있으니까 또 저장하지 않아요.

```ts
// 읽기만 하세요 — 린넨 셔츠 2개, 캔버스 토트백 1개를 담았을 때의 cart
[
  { id: 1, quantity: 2 },
  { id: 8, quantity: 1 },
]
```

이 `cart` 는 **카드**(담기 버튼)와 **머리 영역**(`🛒 3개`)이 함께 써요. 그래서 공통 부모 **App** 이 가져요. (React 복습 ① 문제 8과 같은 상황이에요)

```
App  ← cart (state), handleAddToCart, getQuantity
 │      cartCount, cartTotal (계산값)
 ├─ header: 🛒 {cartCount}개 · {cartTotal}
 └─ ProductCard × 8  (props: quantity, onAddToCart)
```

### ✍️ 따라 치기 — Step 6. 장바구니 state와 담기 함수

⏱ 훈련생 실습 14분

① 장바구니 항목의 모양에 이름을 붙여요. `src/App.tsx` 의 `type CategoryFilter = ...` 줄 **바로 아래에**(함수 밖) 칩니다.

```tsx
type CartItem = {
  id: number;
  quantity: number;
};
```

② `const [maxPrice, ...]` **바로 아래에** state를 추가합니다. 빈 배열로 시작하니 `<CartItem[]>` 를 꼭 적어요. (Day 16 `useState<Product[]>([])` 와 같아요)

```tsx
  const [cart, setCart] = useState<CartItem[]>([]);
```

③ `handleToggleLike` 함수 **아래에** 담기 함수를 칩니다.

```tsx
  function handleAddToCart(id: number) {
    const found = cart.find((item) => item.id === id);
    if (found) {
      setCart(cart.map((item) => (item.id === id ? { ...item, quantity: item.quantity + 1 } : item)));
    } else {
      setCart([...cart, { id, quantity: 1 }]);
    }
  }
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

아직 **화면 변화는 없어요.** 함수를 만들기만 했고, 부르는 버튼은 Step 7에서 만들어요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 7분

| 코드 | 뜻 |
|---|---|
| `type CartItem = { ... }` | `{ id, quantity }` 모양에 이름 붙이기. `{ id, quantity: 1 }` 처럼 칸이 빠지거나 `quantity: '1'` 처럼 글자를 넣으면 `npm run build` 가 잡아 줘요 |
| `cart.find((item) => item.id === id)` | 이미 담긴 상품인지 찾기. 없으면 `undefined` (Day 04). 그래서 `found` 의 타입은 `CartItem \| undefined` 예요 |
| `if (found)` | 찾았으면(이미 담겼으면). 이 안에서는 `found` 가 `CartItem` 이에요(좁히기) |
| `{ ...item, quantity: item.quantity + 1 }` | 그 항목만 개수를 1 올린 **새 객체** (Day 15 `handleToggle` 과 같은 모양) |
| `[...cart, { id, quantity: 1 }]` | 처음 담는 상품이면 맨 끝에 1개짜리로 추가. `{ id }` 는 `{ id: id }` 의 줄임 |

### ✍️ 따라 치기 — Step 7. 카드에 담기 버튼

⏱ 훈련생 실습 21분

① `handleAddToCart` **아래에** "이 상품을 몇 개 담았는지" 알려 주는 함수를 칩니다.

```tsx
  function getQuantity(id: number) {
    const cartItem = cart.find((item) => item.id === id);
    return cartItem ? cartItem.quantity : 0;
  }
```

② return 안의 `<ProductCard ... />` 를 아래처럼 바꿉니다. (props 가 늘어서 여러 줄로 써요)

```tsx
          <ProductCard
            key={product.id}
            product={product}
            quantity={getQuantity(product.id)}
            onToggleLike={handleToggleLike}
            onAddToCart={handleAddToCart}
          />
```

③ `src/components/ProductCard.tsx` 에서 props 타입과 받는 props를 늘립니다. `type ProductCardProps = { ... }` 와 함수 첫 줄을 아래처럼 바꿔요.

```tsx
type ProductCardProps = {
  product: Product;
  quantity: number;
  onToggleLike: (id: number) => void;
  onAddToCart: (id: number) => void;
};

function ProductCard({ product, quantity, onToggleLike, onAddToCart }: ProductCardProps) {
```

④ 같은 파일의 `<p className="product-price">...</p>` **바로 아래에**(`</div>` 위) 담기 버튼을 칩니다.

```tsx
        <button className="cart-btn" type="button" onClick={() => onAddToCart(product.id)}>
          {quantity > 0 ? `담기 (${quantity})` : '담기'}
        </button>
```

### 🤔 예상해 보기

⏱ 훈련생 실습 3분

`린넨 셔츠` 의 `담기` 를 두 번, `캔버스 토트백` 의 `담기` 를 한 번 누르면 각 버튼의 글자는? 그다음 `상의` 카테고리로 걸렀다가 `전체` 로 돌아오면요?

### 🔍 결과 확인

⏱ 훈련생 실습 3분

- 카드마다 가격 아래에 파란 테두리 `담기` 버튼이 생겨요.
- 린넨 셔츠 `담기 (2)`, 캔버스 토트백 `담기 (1)`, 나머지는 `담기`.
- 카테고리를 바꿔도, 정렬을 바꿔도 숫자가 **그대로**예요. 숫자는 카드가 아니라 App 의 `cart` 에 있으니까요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 7분

| 코드 | 뜻 |
|---|---|
| `cartItem ? cartItem.quantity : 0` | 찾았으면 그 개수, 못 찾았으면 0. 삼항의 `?` 왼쪽에서 확인했으니 `cartItem.quantity` 를 써도 돼요(좁히기) |
| `onAddToCart: (id: number) => void;` | "숫자 id 를 받고 돌려주는 값은 없는 함수" (Day 13·16의 함수 props 타입). App 에서 `onAddToCart` 를 안 넘기면 `npm run build` 가 `Property 'onAddToCart' is missing ...` 으로 알려 줘요 |
| `quantity={getQuantity(product.id)}` | 여기서는 괄호를 붙여 **바로 실행**해요. "숫자"를 넘기는 거라서요 (`onClick` 처럼 "나중에 실행할 함수"를 넘기는 자리와 달라요) |
| ``{quantity > 0 ? `담기 (${quantity})` : '담기'}`` | 담은 게 있으면 개수까지 (Day 14 삼항 + Day 03 템플릿 리터럴) |

### ✍️ 따라 치기 — Step 8. 머리 영역에 장바구니 요약

⏱ 훈련생 실습 13분

① `src/App.tsx` 의 `let sortedProducts ...` 덩어리 **아래에**(`let countText` 위) 계산을 칩니다.

```tsx
  let cartCount = 0;
  let cartTotal = 0;
  for (const item of cart) {
    const product = products.find((p) => p.id === item.id);
    cartCount += item.quantity;
    if (product) {
      cartTotal += product.price * item.quantity;
    }
  }
```

② return 안의 `<h1>MY SHOP</h1>` **바로 아래에** 요약을 칩니다.

```tsx
        <p className="cart-summary">
          🛒 {cartCount}개 · {formatPrice(cartTotal)}
        </p>
```

### 🤔 예상해 보기

⏱ 훈련생 실습 2분

Step 7처럼 린넨 셔츠 2개, 캔버스 토트백 1개를 담았다면 요약 문장은? (39,000 × 2 + 29,000)

### 🔍 결과 확인

⏱ 훈련생 실습 3분

- 처음: `🛒 0개 · 0원`
- 린넨 셔츠 2번 + 토트백 1번: `🛒 3개 · 107,000원`
- 하트를 누르거나 검색해도 요약은 그대로, `담기` 를 누를 때만 바뀌어요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 6분

| 코드 | 뜻 |
|---|---|
| `for (const item of cart)` | 담은 항목을 하나씩 꺼내 반복 (Day 04) |
| `products.find((p) => p.id === item.id)` | 그 id 의 상품 정보(이름·가격) 찾기. 이름을 `p` 로 짧게 쓴 건, 바깥의 `product` 와 헷갈리지 않게 하려고요 |
| `cartCount += item.quantity` | 개수는 **수량을** 더해요 (항목 수가 아니라) |
| `if (product) { ... }` | `find` 는 못 찾으면 `undefined` 를 줘요(`Product \| undefined`). **있을 때만** 금액에 더해요 |
| `product.price * item.quantity` | 가격 × 개수 |

### 💡 왜 cartCount 를 state로 만들지 않았을까?

⏱ 강사 설명 3분

`cartCount` 와 `cartTotal` 은 `cart` 와 `products` 로 **언제든 계산**할 수 있어요. 따로 state로 두면 담을 때마다 세 군데(`cart`, 개수, 금액)를 함께 바꿔야 하고, 한 곳만 빠뜨려도 숫자가 틀려요. (React 복습 ① 문제 9, react.dev "Avoid redundant state")

### 💥 일부러 틀려 보기 — 확인 없이 꺼내 쓰면

⏱ 훈련생 실습 6분

Step 8 ①의 `if (product) {` 줄과 짝이 되는 `}` 줄을 지워서, 가운데 `cartTotal += product.price * item.quantity;` 한 줄만 남기고 저장하세요. 화면은 **그대로 잘 돼요.** (`npm run dev` 는 타입 검사를 안 해요.) 새 터미널에서 `npm run build` 를 쳐 보세요.

```
src/App.tsx:109:18 - error TS18048: 'product' is possibly 'undefined'.

109     cartTotal += product.price * item.quantity;
                     ~~~~~~~


Found 1 error in src/App.tsx:109
```

- "`product` 는 undefined 일 수도 있어요." → `find` 는 못 찾으면 `undefined` 를 주니까요. (줄 번호는 여러분 파일에 따라 달라요)
- 지금 데이터로는 늘 찾아지지만, 나중에 상품이 목록에서 빠지면(품절 삭제 등) 화면이 통째로 멈출 수 있어요. TypeScript 가 그 **가능성**을 미리 알려 준 거예요.
- `if (product) { ... }` 로 되돌리고 `npm run build` 가 통과하는지 확인하세요. Day 16의 `Product | null` 을 `?.` 로 안전하게 꺼낸 것과 같은 생각이에요.

🎉 **세 기능 완성!** 정렬 · 가격 범위 · 장바구니가 서로 방해하지 않고 함께 동작해요.

### 🔧 바꿔보기

⏱ 훈련생 실습 4분

- 요약 문구를 `장바구니 {cartCount} | {formatPrice(cartTotal)}` 처럼 여러분 마음에 드는 모양으로 바꿔 보세요. Figma 시안의 장바구니 배지를 떠올리며!
- Step 8 계산 안의 `cartCount += item.quantity;` 를 `cartCount += 1;` 로 바꾸면 린넨 셔츠 2개 + 토트백 1개일 때 숫자는? (→ `2개`. 상품 **종류** 수가 돼요) 확인했으면 돌려 두세요.

---

## 실습 과제

> ⏱ [둘째 날 2~4교시] 훈련생 실습 111분

### 기본 과제 — 빼기 · 비우기 · 빈 장바구니 문구

⏱ 훈련생 실습 70분

> 🔴 **AI 없이** 해요 · 막히면 🟡 "정답 말고 **힌트만** 줘"

1. 강의 자료 `exercises/` 폴더를 **통째로 복사**해 `react-basic` 안에 `my-shop-day16a-exercise` 로 두고 VS Code로 엽니다. (오늘 따라 치기 Step 1~8을 끝낸 상태예요. `my-shop` 과는 **다른 폴더**예요.)
2. 터미널에서 `npm install` → `npm run dev`.
3. `// TODO` 를 **번호 순서대로** 채웁니다. TODO 주석은 지우지 말고 그 아래에 쳐요. (필요한 CSS는 `practice.css` 에 준비돼 있어요)

할 일 요약:
1. `App.tsx` — `handleRemoveFromCart(id: number)`: 1개면 빼기(`filter`), 아니면 개수 −1(`map`)
2. `App.tsx` — `<ProductCard>` 에 `onRemoveFromCart` 내려 주기
3. `ProductCard.tsx` — props 받기(3-1: `ProductCardProps` 에 `onRemoveFromCart: (id: number) => void;` 추가), 담은 게 있을 때만 `빼기` 버튼(3-2)
4. `App.tsx` — `handleClearCart()`(4-1), 머리 영역에 `비우기` 버튼 + 비었을 때 `disabled`(4-2)
5. `App.tsx` — 장바구니 문구 `cartText`: 비었으면 `🛒 비어 있어요`

> 💡 TODO 2를 먼저 하면 3-1을 끝낼 때까지 `npm run build` 가 `error TS2322` 와 함께 `Property 'onRemoveFromCart' does not exist on type 'IntrinsicAttributes & ProductCardProps'.` 를 보여 줘요. 타입에 아직 그 칸이 없어서예요. 3-1까지 하면 사라져요.

**확인 방법**: 마지막에 `npm run build` 와 `npm run lint` 가 오류 없이 끝나는지도 확인하세요. 처음 `🛒 비어 있어요` 와 흐린 `비우기`(눌리지 않음). 린넨 셔츠 `담기` 2번 → `🛒 2개 · 78,000원`, 카드에 `빼기` 가 생김. `빼기` 2번 → 카드의 `빼기` 가 사라지고 다시 `🛒 비어 있어요`. 여러 개 담고 `비우기` → 한 번에 비어요.

### 도전 과제 — 장바구니 패널과 무료 배송 안내

⏱ 훈련생 실습 21분

> 🟢 **AI 써도 돼요** — 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 해요

`exercises/challenge.md` 를 읽고 직접 설계해 보세요. (힌트만 있어요!)
- 담은 상품을 `린넨 셔츠 × 2 …… 78,000원` 처럼 보여 주는 패널
- 50,000원까지 남은 금액을 알려 주는 무료 배송 안내

정답은 `solutions/` 폴더에 있어요(`npm install` → `npm run dev`). **먼저 스스로 끝까지 해 본 다음** 비교하세요.

### 🤖 AI 실무 — 나의 첫 스킬 만들기 — 코드 리뷰 체크리스트

⏱ 훈련생 실습 20분

> 🟢 **AI 써요** — 이 회차의 🔴 과제(따라 치기·기본 과제)를 **AI 없이** 끝낸 뒤에 해요. 일하는 순서는 [AI 실무 7단계](../../docs/AI-실무-설계.md#ai-실무-7단계) 그대로예요. [로드맵](../../docs/AI-실무-설계.md#2-여섯-단계-로드맵)에서는 **4단계 · 에이전트 코딩(Claude Code)** 이에요.

> 💡 **스킬(Skill)이란?** 반복하는 작업 지침을 `SKILL.md` 한 장(폴더 하나)으로 묶은 거예요. 맨 위 `description`(언제 쓰는지)이 요청과 맞으면 AI가 **스스로 꺼내 쓰고**, `/이름` 으로 직접 부를 수도 있어요. 저장소의 `.claude/skills/` 에 두고 커밋하면 팀 모두가 같은 기준으로 써요. (예전의 사용자 명령 `.claude/commands` 는 스킬로 합쳐졌어요.)
>
> 자세한 표: [기능 사전](../../docs/AI-실무-설계.md#claude-code-기능-사전-수업에서-쓰는-것만)

| 도구 | AI 역할 | 오늘 익히는 실무 기술 |
|---|---|---|
| Claude Code (VS Code 터미널에서 `claude`) — 스킬 | 스킬 작성자 | **스킬(SKILL.md)** 로 반복 작업을 표준화 |

1. **맥락 주기**: (새 프로젝트 폴더라면 지난 회차 프로젝트의 `CLAUDE.md` 와 `.claude/` 폴더를 먼저 복사해 와요. Claude Code는 VS Code 터미널에서 **프로젝트 폴더로 이동한 뒤** `claude` 로 실행해요.) 프로젝트에 `.claude/skills/review-checklist/SKILL.md` 를 만들어요(설명 + 체크리스트).
2. **사양(파일 내용)**: 아래 내용을 그 파일에 **직접 쳐요**(AI에게 붙여 넣는 글이 아니에요).

```text
---
name: review-checklist
description: 수업 React 코드를 체크리스트로 점검할 때 쓴다
---
1. props 와 state 타입이 있는가
2. key 가 index 가 아닌가
3. 사용자 입력이 innerHTML 로 들어가지 않는가
4. npm run build 통과
결과는 표(항목 · 통과/실패 · 파일:줄)로.
```

3. **검증**: `/review-checklist` 로 불러 보고, 결과를 **직접** 확인해요. 스킬은 팀 저장소에 커밋하면 모두 같은 기준으로 써요.
4. **기록**: AI 사용 기록 3칸(맡긴 것 / 내가 고친 것 / 한 줄씩 설명할 수 있나?)을 채워요.
---
name: review-checklist
description: 수업 React 코드를 체크리스트로 점검할 때 쓴다
---
1. props 와 state 타입이 있는가
2. key 가 index 가 아닌가
3. 사용자 입력이 innerHTML 로 들어가지 않는가
4. npm run build 통과
결과는 표(항목 · 통과/실패 · 파일:줄)로.
```

3. **검증**: `/review-checklist` 로 불러 보고, 결과를 **직접** 확인해요. 스킬은 팀 저장소에 커밋하면 모두 같은 기준으로 써요.
4. **기록**: AI 사용 기록 3칸(맡긴 것 / 내가 고친 것 / 한 줄씩 설명할 수 있나?)을 채워요.
---
name: review-checklist
description: 수업 React 코드를 체크리스트로 점검할 때 쓴다
---
1. props 와 state 타입이 있는가
2. key 가 index 가 아닌가
3. 사용자 입력이 innerHTML 로 들어가지 않는가
4. npm run build 통과
결과는 표(항목 · 통과/실패 · 파일:줄)로.
```

3. **검증**: `/review-checklist` 로 불러 보고, 결과를 **직접** 확인해요. 스킬은 팀 저장소에 커밋하면 모두 같은 기준으로 써요.
4. **기록**: AI 사용 기록 3칸(맡긴 것 / 내가 고친 것 / 한 줄씩 설명할 수 있나?)을 채워요.

---

## 자주 나는 오류

> ⏱ [둘째 날 4교시] 강사 설명 8분

| 증상 (실제 메시지) | 원인 | 해결 |
|---|---|---|
| 콘솔: ``Use the `defaultValue` or `value` props on <select> instead of setting `selected` on <option>.`` | `<option>` 에 `selected` 를 붙임 | `selected` 를 지우고 `<select value={sortOrder}>` 로. 처음 값은 `useState(...)` 에서 |
| 드롭다운·슬라이더를 움직여도 안 바뀜 + 콘솔: ``You provided a `value` prop to a form field without an `onChange` handler. ...`` | `value` 만 있고 `onChange` 가 없음 | `onChange={(event) => setSortOrder(event.target.value)}` |
| 정렬을 골라도 목록 순서가 그대로 (오류 없음) | `<ul>` 안이 아직 `visibleProducts.map` | `sortedProducts.map` 으로 |
| 슬라이더 옆 글자가 `90000원` 처럼 쉼표 없이 나옴 | `Number()` 없이 글자를 그대로 state에 넣음 | `setMaxPrice(Number(event.target.value))` |
| 화면이 하얗고 콘솔: `Uncaught ReferenceError: formatPrice is not defined` | App.tsx 에 `formatPrice` import 를 안 함 | Step 4 ②의 import 줄 |
| `npm run build`: `error TS2345: Argument of type 'string' is not assignable to parameter of type 'SetStateAction<number>'.` | 슬라이더 값을 `Number()` 없이 넣음 | `setMaxPrice(Number(event.target.value))` |
| `npm run build`: `error TS18048: 'product' is possibly 'undefined'.` | `find` 결과를 확인 없이 씀 | `if (product) { ... }` 로 좁히기 |
| `npm run build`: `error TS2741: Property 'onAddToCart' is missing in type '{ ... }' but required in type 'ProductCardProps'.` | `<ProductCard>` 에 `onAddToCart` 를 안 넘김 | `onAddToCart={handleAddToCart}` |
| `npm run build`: `error TS2322: Type '{ ... onRemoveFromCart: (id: number) => void; }' is not assignable to type 'IntrinsicAttributes & ProductCardProps'.` 아래 줄에 `Property 'onRemoveFromCart' does not exist on type 'IntrinsicAttributes & ProductCardProps'.` | App 에서 넘긴 prop 이 `ProductCardProps` 에 없음 | `ProductCardProps` 에 `onRemoveFromCart: (id: number) => void;` 추가 |
| `npm run build`: `error TS2339: Property 'id' does not exist on type 'never'.` | `useState([])` 처럼 빈 배열 state 에 타입을 안 적음 | `useState<CartItem[]>([])` |
| 화면은 그대로이고 `담기` 를 눌러도 반응 없음 + 콘솔: `Uncaught TypeError: onAddToCart is not a function` | `<ProductCard>` 에 `onAddToCart` 를 안 넘김, 또는 이름 오타 | 넘기는 이름과 받는 이름을 똑같이 |
| `담기` 숫자가 늘 그대로 | `cart.push(...)` 처럼 원래 배열을 고침 | `setCart([...cart, ...])` / `setCart(cart.map(...))` |
| 카드에 숫자 `0` 이 보임 | `{quantity && <button>...}` 처럼 `&&` 왼쪽에 숫자 | `{quantity > 0 && ...}` (Day 14) |
| `git switch -c ...` 에 `fatal: a branch named 'practice/shop-plus' already exists` | 이미 그 브랜치를 만들었음 | `git switch practice/shop-plus` (`-c` 빼고) |

## 오늘의 체크리스트

> ⏱ [둘째 날 4교시] 훈련생 실습 5분

- [ ] `<select>` 를 `value` + `onChange` 로 제어하고, `selected` 대신 state의 처음 값을 쓴다
- [ ] `sort` 전에 `[...배열]` 로 복사하는 이유를 말할 수 있다
- [ ] range 입력값을 `Number()` 로 바꿔 state에 넣는다
- [ ] 거르기 조건을 `const matchXxx` + `&&` 로 늘릴 수 있다
- [ ] `type CartItem` 과 `useState<CartItem[]>([])` 로 담기를 만들고, 개수·금액을 계산값으로 보여 줄 수 있다
- [ ] `find` 결과(`Product | undefined`)를 `if` 로 좁혀 쓰고, `npm run build`·`npm run lint` 를 통과시킬 수 있다
- [ ] 연습용 브랜치에서 커밋하고 `main` 으로 돌아올 수 있다

---

## 오늘 작업 커밋하기

> ⏱ [둘째 날 4교시] 훈련생 실습 10분

⏱ 바로 아래 본문 — 훈련생 실습 7분

오늘은 **연습용 브랜치**에 커밋하고 GitHub에 올린 뒤, **`main` 으로 돌아와요.** 내일 Day 17이 `main`(Day 16 최종본)에서 시작하기 때문이에요.

**1. 브랜치에 커밋하고 올리기** — `my-shop` 터미널에서 (개발 서버가 켜져 있으면 새 터미널에서)

```bash
git add .
git commit -m "feat: 가격 정렬·가격 범위·장바구니 담기 추가"
git push -u origin practice/shop-plus
```

- 새 브랜치를 처음 올릴 때는 `-u origin 브랜치이름` 이 필요해요. (Day 27) 빼먹으면 `fatal: The current branch practice/shop-plus has no upstream branch.` 가 나와요. 안내된 명령을 그대로 치면 돼요.
- GitHub `my-shop` 저장소 페이지에서 브랜치 선택 메뉴(처음엔 `main` 이라고 쓰인 버튼)를 눌러 `practice/shop-plus` 를 고르면 오늘 작업이 보여요.

**2. `main` 으로 돌아오기**

```bash
git switch main
```

### 🤔 예상해 보기

⏱ 훈련생 실습 3분

`git switch main` 을 하고 나면 VS Code의 `src/practice.css` 파일과 화면의 `담기` 버튼은 어떻게 될까요?

<details>
<summary>정답 보기</summary>

**둘 다 사라져요.** `main` 에는 아직 오늘 커밋이 없으니까요. 지워진 게 아니라 `practice/shop-plus` 브랜치에 그대로 있어요. 다시 보고 싶으면 `git switch practice/shop-plus`, 그다음 꼭 `git switch main` 으로 돌아와 두세요. (Day 27에서 본 그대로예요)
</details>

- 오늘 작업을 `main` 에 **합치지(merge) 않아요.** 내일 Day 17 README가 Day 16 최종본을 기준으로 코드를 옮기기 때문이에요. 브랜치는 "오늘의 연습 기록"으로 남겨 둬요.
- 과제 폴더(`my-shop-day16a-exercise`)는 저장소에 넣지 않아요. 강사가 제출 방법을 따로 안내하면 그대로 따르세요.

## 다음 시간 예고

> ⏱ [둘째 날 4교시] 강사 설명 3분

React 기초 단원 끝! 다음 시간(Day 17)부터는 `my-shop`(`main`)에 **React Router** 로 상품 상세 페이지(`/products/3`)·소개 페이지·404 페이지를 붙여요. 오늘 정렬·장바구니에서 연습한 "데이터는 App 에, 계산은 그릴 때" 원칙이 페이지가 여러 개가 되어도 그대로 쓰여요. 시작 전에 `git branch` 로 `* main` 인지 꼭 확인하세요.
