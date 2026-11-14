# React 복습 ① state·props·폼

> 📅 과정 54일차 · [109일 목차](../../README.md)

> Day 11~15에서 배운 React 기초를 **한 장의 표**로 다시 보고, **손으로 결과를 맞혀 보는 문제**를 푼 다음, 작은 앱 하나를 처음부터 만들며 몸에 붙여요.
> Figma로 치면 지금까지 만든 컴포넌트·Variant·프로토타입 연결을 **한 화면에 다시 모아 점검하는 날**이에요. 내일(Day 16)은 상품 앱을 React로 다시 만드니까, 오늘 막힌 곳을 꼭 풀고 가요.

> ✍️ **오늘의 약속**: 코드는 복사하지 말고 **직접 쳐 보세요.** 오타가 나고 그걸 고치는 과정이 공부입니다.
> 막히면 `examples/` 폴더의 완성본과 **한 줄씩** 비교해 보세요. 파일 안의 `===== Step 번호. 제목 =====` 주석이 이 문서의 Step과 같아요.
> 💾 코드를 여러 조각으로 나눠 칠 때, 조각을 다 치기 전에 저장하면 오류 창이 뜰 수 있어요. 마지막 조각까지 치고 저장하면 사라져요.

## 오늘의 목표
- [ ] 코드만 보고 화면과 콘솔에 무엇이 나올지 **먼저 말한 뒤** 확인할 수 있다.
- [ ] props·state·이벤트·조건부·목록·폼을 한 앱 안에서 함께 쓸 수 있다.
- [ ] 여러 컴포넌트가 쓰는 데이터를 공통 부모에 두고, 계산할 수 있는 값은 state로 만들지 않을 수 있다.

## 오늘 쓰는 말 (용어 사전)
오늘은 대부분 **이미 배운 말**이에요. 뜻이 바로 떠오르지 않는 줄에 표시해 두고, 그 회차 README를 다시 열어 보세요.

| 용어 | 쉬운 뜻 | 처음 배운 곳 |
|---|---|---|
| 컴포넌트 | 화면 조각을 돌려주는 **함수**. 이름은 대문자로 시작 | Day 12 |
| props (프롭스) | 부모가 자식에게 넘겨주는 값. Figma 인스턴스의 속성 패널 | Day 12 |
| `children` | `<Card>` 와 `</Card>` **사이에** 넣은 내용 | Day 12 |
| state (스테이트) | 컴포넌트가 **기억하는 값**. 바뀌면 React가 다시 그려요 (`useState`) | Day 13 |
| 스냅숏 (Snapshot) | 한 번 그릴 때의 state는 **그 순간의 사진**이라 함수 안에서 바로 안 바뀌어요 | Day 13 |
| 이벤트 / `onClick` | "누르면 이 함수를 실행해 줘" | Day 13 |
| 조건부 렌더링 | 조건에 따라 보이기/숨기기. `? :`, `&&` | Day 14 |
| `map` 과 `key` | 배열 → 화면 목록. 항목마다 겹치지 않는 `key` | Day 14 |
| 제어 컴포넌트 | 입력창의 글자를 state가 쥐고 있는 입력창. `value` + `onChange` | Day 15 |
| 불변성 | state 안의 배열·객체는 직접 고치지 않고 **새로 만들어** 바꾸기 | Day 15 |
| state 끌어올리기 | 여러 컴포넌트가 같이 쓰는 state를 **공통 부모**로 옮기기 | Day 15 |
| 계산값 (Derived value) | state로 **계산해서** 얻는 값. 예) 남은 개수 = `items.filter(...).length`. 따로 state로 만들지 않아요 | 오늘 정리 |
| `type="number"` | 숫자만 칠 수 있는 입력창. 그래도 `event.target.value` 는 **글자**(`'39000'`)예요 | 오늘 |
| `for...of` | 배열에서 하나씩 꺼내 반복하기 (Day 04) | Day 04 |

---

## 준비하기

1. VS Code로 `react-basic` 폴더를 열고, 어제 개발 서버가 켜져 있으면 `Ctrl + C` 로 끕니다.
2. 오늘 프로젝트를 만들고 켭니다. (`Which linter to use?` → **Oxlint**, `Install with npm and start now?` → **No**)

```bash
npm create vite@latest day15a-review -- --template react
cd day15a-review
npm install
npm run dev
```

3. 첫 화면 비우기 (Day 15와 같은 순서)
   - `src/App.jsx` 를 열어 내용을 **먼저 전부 지우고 저장** → 그다음 `src/App.css` 삭제 (순서가 바뀌면 App.jsx 가 지워진 App.css 를 찾느라 오류 창이 떠요. 비운 동안 화면이 하얀 건 정상이에요)
   - `src/index.css` 는 내용을 모두 지우고 강의 자료 `examples/src/index.css` 를 **통째로 복사해 붙여 넣기** (오늘 주제는 CSS가 아니라서 미리 준비했어요)
   - `src/components` 폴더 만들기

```
day15a-review/
└─ src/
   ├─ components/     ← Step 1·2·4에서 Summary, ItemRow, ItemForm
   ├─ App.jsx         ← Step 1에서 새로 써요
   ├─ index.css       ← examples/src/index.css 내용
   ├─ main.jsx
   └─ utils.js        ← Step 1에서 만들어요 (formatPrice)
```

---

## 1. 한눈에 보는 Day 11~15

먼저 표를 **소리 내어 읽듯이** 훑어보세요. "이건 설명할 수 있다"에 ✔, "헷갈린다"에 ✘ 를 표시해 두면, 아래 문제를 풀 때 어디를 다시 볼지 알 수 있어요.

| 하고 싶은 것 | React에서 쓰는 모양 | Figma로 치면 | ✔/✘ |
|---|---|---|---|
| 화면 조각 만들기 | `function Card() { return (...); }` | 메인 컴포넌트 | |
| 조각 쓰기 | `<Card />` | 인스턴스 놓기 | |
| 값 넘기기 | `<Card title="공지" />` → `function Card({ title })` | 인스턴스 속성 패널 | |
| 안쪽 내용 넘기기 | `<Card>내용</Card>` → `{children}` | 슬롯(빈자리)에 레이어 넣기 | |
| 기억하는 값 | `const [count, setCount] = useState(0);` | Variant 상태 | |
| 누르면 실행 | `onClick={handleClick}` 또는 `onClick={() => setCount(count + 1)}` | On click 인터랙션 | |
| 둘 중 하나 보이기 | `{isDark ? '라이트' : '다크'}` | Variant 바꾸기 | |
| 있을 때만 보이기 | `{count > 0 && <p>...</p>}` | 레이어 보이기/숨기기 | |
| 배열 → 목록 | `{items.map((item) => <li key={item.id}>...</li>)}` | 같은 인스턴스 여러 개 | |
| 입력창과 state 연결 | `value={text}` + `onChange={(event) => setText(event.target.value)}` | 텍스트 레이어를 변수에 연결 | |
| 폼 제출 | `<form onSubmit={handleSubmit}>` + `event.preventDefault();` | — | |
| 배열 state 바꾸기 | 추가 `[...items, newItem]` · 수정 `map` · 삭제 `filter` | — | |
| 여럿이 쓰는 state | 공통 부모가 갖고 **값과 함수를 props로** 내려 주기 | 라이브러리 변수 | |

> 💡 오늘 새로 정리하는 원칙 하나: **계산할 수 있는 값은 state로 만들지 않는다.** react.dev "Choosing the State Structure" 문서의 "Avoid redundant state(겹치는 state 피하기)" 원칙이에요. Day 14의 `visibleProducts`, Day 15의 `remainingCount` 가 모두 이 원칙대로 **계산**한 값이었어요.

---

## 2. 손으로 풀어 보는 문제

코드는 **읽기만 하세요.** 공책에 "화면에 무엇이, 콘솔에 무엇이" 나올지 **먼저 적은 다음** 정답을 여세요. 맞힌 개수보다 **왜 그런지 말할 수 있는지**가 중요해요.

### 🤔 예상해 보기 — 문제 1. props 기본값
```jsx
function Badge({ label, color = 'gray' }) {
  return <span className={`badge badge-${color}`}>{label}</span>;
}

// App 의 return 안
<Badge label="NEW" />
<Badge label="SALE" color="red" />
```
두 `<span>` 에는 각각 어떤 class가 붙을까요?

<details>
<summary>정답 보기</summary>

`<span class="badge badge-gray">NEW</span>` 와 `<span class="badge badge-red">SALE</span>`.
첫 번째는 `color` 를 안 넘겼으니 **기본값** `'gray'` 가 쓰였어요. (Day 12 기본값)
</details>

### 🤔 예상해 보기 — 문제 2. children
```jsx
function Card({ title, children }) {
  return (
    <section className="card">
      <h2>{title}</h2>
      {children}
    </section>
  );
}

<Card title="공지">
  <p>내일은 휴강이에요.</p>
</Card>
```
`<section>` 안에는 무엇이 어떤 순서로 들어갈까요?

<details>
<summary>정답 보기</summary>

`<h2>공지</h2>` 다음에 `<p>내일은 휴강이에요.</p>`. 태그 **사이**에 넣은 `<p>` 가 `children` 으로 들어가 `{children}` 자리에 그려져요.
</details>

### 🤔 예상해 보기 — 문제 3. state는 스냅숏
```jsx
const [count, setCount] = useState(0);

function handleClick() {
  setCount(count + 1);
  setCount(count + 1);
  console.log(count);
}
```
버튼을 **처음 한 번** 누르면 화면의 숫자와 콘솔은? **한 번 더** 누르면?

<details>
<summary>정답 보기</summary>

- 첫 클릭: 화면 `1`, 콘솔 `0`
- 두 번째 클릭: 화면 `2`, 콘솔 `1`

이번 그림에서 `count` 는 **사진처럼 고정**이에요. 두 줄 모두 `setCount(0 + 1)` 이라 1이 되고, `console.log` 도 사진 속 값 `0` 을 찍어요. (Day 13 "set 함수는 다음 그림을 예약해요")
</details>

### 🤔 예상해 보기 — 문제 4. `&&` 와 숫자 0
```jsx
const cartCount = 0;

return <div>{cartCount && <p>장바구니에 {cartCount}개</p>}</div>;
```
화면에는 무엇이 보일까요?

<details>
<summary>정답 보기</summary>

숫자 **`0`** 이 보여요. `&&` 는 왼쪽이 거짓 같은 값이면 **왼쪽 값 자체**를 돌려주는데, React는 `false` 는 안 그리지만 숫자 `0` 은 그려요. 그래서 `{cartCount > 0 && ...}` 처럼 **참/거짓이 나오는 비교식**을 써요. (Day 14 틀려 보기)
</details>

### 🤔 예상해 보기 — 문제 5. 인스턴스마다 따로인 state
```jsx
// Counter 는 안에 useState(0) 이 있고, +1 버튼이 있는 컴포넌트예요 (Day 13)
<Counter />
<Counter />
```
**첫 번째** 카운터의 `+1` 만 세 번 누르면 두 카운터의 숫자는?

<details>
<summary>정답 보기</summary>

첫 번째 `3`, 두 번째 `0`. `<Counter />` 를 쓸 때마다 **자기만의 state**를 가져요. Figma 인스턴스 하나의 Variant를 바꿔도 다른 인스턴스는 그대로인 것과 같아요.
</details>

### 🤔 예상해 보기 — 문제 6. 괄호 하나 차이
```jsx
<button type="button" onClick={handleDelete(todo.id)}>삭제</button>
```
`handleDelete` 안에서는 `setTodos(...)` 를 불러요. 저장하면 어떻게 될까요?

<details>
<summary>정답 보기</summary>

화면이 하얘지고 콘솔에 `Uncaught Error: Too many re-renders. React limits the number of renders to prevent an infinite loop.`
괄호를 붙이면 **그리는 도중에 바로 실행** → state 바뀜 → 다시 그림 → 또 실행… 끝없이 돌아요. 인자를 넘길 때는 `onClick={() => handleDelete(todo.id)}` 처럼 **화살표 함수로 감싸요.** (Day 13·15)
</details>

### 🤔 예상해 보기 — 문제 7. push 로 추가하면?
```jsx
function handleAdd() {
  todos.push({ id: 3, text: '새 할 일', done: false });
  setTodos(todos);
}
```
버튼을 누르면 목록에 `새 할 일` 이 보일까요?

<details>
<summary>정답 보기</summary>

**안 보여요.** (오류도 없어요.) 원래 배열을 고쳐서 **같은 배열**을 다시 넘겼더니 React가 "같은 값이네" 하고 다시 그리지 않아요. `setTodos([...todos, newTodo])` 처럼 **새 배열**을 넘겨야 해요. (Day 15 불변성)
</details>

### 🤔 예상해 보기 — 문제 8. 데이터는 어디에?
상품 목록 화면이 있어요. 맨 위 `Header` 컴포넌트에는 `장바구니 3` 숫자가, 각 `ProductCard` 에는 `담기` 버튼이 있어요. 둘 다 `App` 안에 있어요.
"장바구니에 담긴 개수" state는 **어느 컴포넌트**에 두어야 할까요? ① Header ② ProductCard ③ App

<details>
<summary>정답 보기</summary>

**③ App.** Header는 개수를 **보여 주고**, ProductCard는 개수를 **바꿔요.** 둘 다 같은 데이터가 필요하니 **가장 가까운 공통 부모**(App)가 갖고, Header에는 값을, ProductCard에는 `onAdd` 같은 함수를 props로 내려 줘요. (Day 15 state 끌어올리기) 내일모레 React 실습에서 진짜로 만들어 봐요.
</details>

### 🤔 예상해 보기 — 문제 9. state로 만들까, 계산할까?
할 일 목록에서 "남은 개수"를 보여 주려고 두 사람이 이렇게 썼어요. 어느 쪽이 좋을까요?
```jsx
// A
const [remainingCount, setRemainingCount] = useState(1);
// ...추가·체크·삭제할 때마다 setRemainingCount(...) 도 함께 부름

// B
const remainingCount = todos.filter((todo) => !todo.done).length;
```

<details>
<summary>정답 보기</summary>

**B.** A는 할 일을 바꿀 때마다 숫자도 따로 맞춰야 해서, 한 곳만 빠뜨려도 **화면 숫자가 틀려져요.** B는 그릴 때마다 `todos` 로 계산하니 **절대 어긋나지 않아요.** react.dev의 "Avoid redundant state" 원칙이에요.
</details>

> 📝 **채점해 보기**: 9문제 중 몇 개를 맞혔나요? 틀린 문제 옆에 그 회차 번호(Day 12~15)를 적고, 아래 실습을 하면서 같은 코드를 다시 만나면 동그라미를 쳐 보세요.

---

## 3. 작은 실습 — 쇼핑 메모 앱

### 개념 이해
살 것을 적어 두는 **쇼핑 메모**를 처음부터 만들어요. 기능은 Day 15 할 일 목록과 비슷하지만, **가격**이 붙어서 "남은 금액"을 계산해요. 완성하면 이런 모습이에요.

```
쇼핑 메모
살 것 1개 · 남은 금액 39,000원
[ 살 것        ] [ 가격 ] [추가]
┌───────────────────────────────────────┐
│ ☐ 린넨 셔츠              39,000원  삭제 │
│ ☑ ̶캔̶버̶스̶ ̶토̶트̶백̶          ̶2̶9̶,̶0̶0̶0̶원̶  삭제 │
└───────────────────────────────────────┘
```

컴포넌트와 데이터는 이렇게 나눠요. **설계부터 보고** 시작하는 습관을 들여요.

```
App  ← items (state), handleAdd, handleToggle, handleDelete
 │      leftItems, leftTotal (계산값)
 ├─ Summary   (props: count, total)            state 없음
 ├─ ItemForm  (props: onAdd)                   name, price (입력 중 글자)
 └─ ItemRow × 개수 (props: item, onToggle, onDelete)   state 없음
```

### ✍️ 따라 치기 — Step 1. 화면 뼈대와 Summary 컴포넌트
① `src/utils.js` 를 새로 만들고 칩니다. (Day 14와 같은 가격 모양 도구)

```js
export const formatPrice = (price) => `${price.toLocaleString('ko-KR')}원`;
```

② `src/components/Summary.jsx` 를 새로 만들고 칩니다.

```jsx
import { formatPrice } from '../utils.js';

function Summary({ count, total }) {
  return (
    <p className="summary">
      살 것 {count}개 · 남은 금액 {formatPrice(total)}
    </p>
  );
}

export default Summary;
```

③ `src/App.jsx` 에 위쪽을 칩니다.

```jsx
import { useState } from 'react';
import Summary from './components/Summary.jsx';

function App() {
  const [items, setItems] = useState([
    { id: 1, name: '린넨 셔츠', price: 39000, bought: false },
    { id: 2, name: '캔버스 토트백', price: 29000, bought: true },
  ]);
```

**바로 아래에** 계산값 두 개를 칩니다.

```jsx
  const leftItems = items.filter((item) => !item.bought);
  let leftTotal = 0;
  for (const item of leftItems) {
    leftTotal += item.price;
  }
```

**바로 아래에** return 과 마무리를 칩니다.

```jsx
  return (
    <div className="page">
      <h1>쇼핑 메모</h1>
      <Summary count={leftItems.length} total={leftTotal} />
    </div>
  );
}

export default App;
```

### 🔍 결과 확인
`쇼핑 메모` 제목 아래에 회색 글씨 `살 것 1개 · 남은 금액 39,000원`. (토트백은 `bought: true` 라 빠졌어요.)

### 한 줄씩 뜯어보기
| 코드 | 뜻 |
|---|---|
| `items.filter((item) => !item.bought)` | 아직 **안 산** 것만 남긴 새 배열 (`!` = 아니면) |
| `let leftTotal = 0;` | 더해 갈 값이라 `let`. 0에서 시작 |
| `for (const item of leftItems)` | 안 산 것을 하나씩 꺼내 반복 (Day 04) |
| `leftTotal += item.price;` | `leftTotal = leftTotal + item.price;` 의 줄임 |
| `<Summary count={...} total={...} />` | 계산한 값을 props로 내려 주기. Summary는 **보여 주기만** 해요 |

### 🔧 바꿔보기
- Step 1 ③의 `캔버스 토트백` 줄에서 `bought: true` 를 `false` 로 바꾸면 요약 문장은? 먼저 말해 보고 확인하세요. (→ `살 것 2개 · 남은 금액 68,000원`) 확인했으면 `true` 로 돌려 두세요.

### ✍️ 따라 치기 — Step 2. 목록 그리기
① `src/components/ItemRow.jsx` 를 새로 만들고 칩니다.

```jsx
import { formatPrice } from '../utils.js';

function ItemRow({ item }) {
  return (
    <li className={item.bought ? 'item is-bought' : 'item'}>
      <span className="item-name">{item.name}</span>
      <span className="item-price">{formatPrice(item.price)}</span>
    </li>
  );
}

export default ItemRow;
```

② `src/App.jsx` 맨 위 import 들 **아래에** 한 줄 추가합니다.

```jsx
import ItemRow from './components/ItemRow.jsx';
```

③ `<Summary ... />` **바로 아래에** 목록을 칩니다.

```jsx
      <ul className="item-list">
        {items.map((item) => (
          <ItemRow key={item.id} item={item} />
        ))}
      </ul>
```

### 🤔 예상해 보기
`ItemRow` 는 자기가 배열의 몇 번째인지 모르는데, 두 줄은 각각 어떤 class를 갖게 될까요? 저장하기 전에 적어 보세요.

### 🔍 결과 확인
흰 줄 두 개: `린넨 셔츠 39,000원`, 그리고 회색 취소선의 `캔버스 토트백 29,000원`. 두 번째 줄만 `bought: true` 라서 `item is-bought` class를 받았어요. 각 `ItemRow` 는 **자기 `item` 만** 보고 모양을 정해요.

### 💥 일부러 틀려 보기 — key 를 빠뜨리면
③에서 `key={item.id}` 를 지우고 저장한 뒤, F12 → Console을 보세요.

```
Each child in a list should have a unique "key" prop.

Check the render method of `App`. See https://react.dev/link/warning-keys for more information.
```
- "목록의 각 항목에 겹치지 않는 `key` 가 있어야 해요"
- `Check the render method of App` → **App 컴포넌트의 `map`** 을 확인하라고 위치까지 알려 줘요.

화면은 멀쩡해 보여도, 항목을 지우거나 순서를 바꿀 때 React가 **어느 줄이 어느 줄인지** 헷갈려요. `key={item.id}` 를 다시 넣어 두세요. (Day 14)

### ✍️ 따라 치기 — Step 3. 구매 체크와 삭제
① `src/App.jsx` 에서 `for (...) { ... }` 반복 **아래에**(return 위) 함수 두 개를 칩니다.

```jsx
  function handleToggle(id) {
    setItems(items.map((item) => (item.id === id ? { ...item, bought: !item.bought } : item)));
  }

  function handleDelete(id) {
    setItems(items.filter((item) => item.id !== id));
  }
```

② 같은 파일의 `<ItemRow ... />` 줄에 함수 두 개를 props로 더 넘깁니다.

```jsx
          <ItemRow key={item.id} item={item} onToggle={handleToggle} onDelete={handleDelete} />
```

③ `src/components/ItemRow.jsx` 의 `function ItemRow({ item }) {` 줄에서 받는 props를 늘립니다.

```jsx
function ItemRow({ item, onToggle, onDelete }) {
```

④ 같은 파일의 `<span className="item-name">...</span>` 한 줄을 체크박스와 함께 `<label>` 로 감쌉니다.

```jsx
      <label className="item-label">
        <input type="checkbox" checked={item.bought} onChange={() => onToggle(item.id)} />
        <span className="item-name">{item.name}</span>
      </label>
```

⑤ `<span className="item-price">...</span>` **바로 아래에** 삭제 버튼을 칩니다.

```jsx
      <button className="delete-btn" type="button" onClick={() => onDelete(item.id)}>
        삭제
      </button>
```

### 🔍 결과 확인
- `린넨 셔츠` 체크 → 취소선 + 요약이 `살 것 0개 · 남은 금액 0원`
- `캔버스 토트백` 체크 해제 → `살 것 1개 · 남은 금액 29,000원` (린넨 셔츠도 체크된 상태라면)
- `삭제` → 그 줄만 사라지고 요약도 함께 바뀌어요.

**요약 숫자를 바꾸는 코드는 한 줄도 안 썼는데** 요약이 따라 바뀌었어요. `items` 가 바뀌어 다시 그릴 때 `leftItems`, `leftTotal` 을 **다시 계산**하니까요.

### 한 줄씩 뜯어보기
| 코드 | 뜻 |
|---|---|
| `{ ...item, bought: !item.bought }` | 원래 항목을 펼쳐 복사하고 `bought` 만 뒤집은 **새 객체** |
| `items.filter((item) => item.id !== id)` | 누른 항목만 **빼고** 남긴 새 배열 |
| `onChange={() => onToggle(item.id)}` | 체크박스가 바뀌면 부모가 준 함수를 **이 항목 id** 와 함께 불러요 |
| `onToggle` / `handleToggle` | 받는 쪽 이름은 `on…`, 만드는 쪽 이름은 `handle…` (Day 15 약속) |

### ✍️ 따라 치기 — Step 4. 입력 폼으로 추가하기
① `src/components/ItemForm.jsx` 를 새로 만들고 위쪽을 칩니다.

```jsx
import { useState } from 'react';

function ItemForm({ onAdd }) {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
```

**바로 아래에** 제출 함수를 칩니다.

```jsx
  function handleSubmit(event) {
    event.preventDefault();
    const trimmed = name.trim();
    if (trimmed === '' || price === '') {
      return;
    }
    onAdd(trimmed, Number(price));
    setName('');
    setPrice('');
  }
```

**바로 아래에** 폼 앞부분을 칩니다.

```jsx
  return (
    <form className="item-form" onSubmit={handleSubmit}>
      <input
        className="input"
        type="text"
        placeholder="살 것"
        value={name}
        onChange={(event) => setName(event.target.value)}
      />
```

**바로 아래에** 가격 입력창, 버튼, 마무리를 칩니다.

```jsx
      <input
        className="input input-price"
        type="number"
        placeholder="가격"
        value={price}
        onChange={(event) => setPrice(event.target.value)}
      />
      <button className="btn" type="submit">
        추가
      </button>
    </form>
  );
}

export default ItemForm;
```

② `src/App.jsx` 맨 위 import 들 **아래에** 추가합니다.

```jsx
import ItemForm from './components/ItemForm.jsx';
```

③ `handleDelete` 함수 **아래에** 추가 함수를 칩니다.

```jsx
  function handleAdd(name, price) {
    const newItem = { id: crypto.randomUUID(), name, price, bought: false };
    setItems([...items, newItem]);
  }
```

④ return 안의 `<Summary ... />` **바로 아래에** 폼을 놓습니다.

```jsx
      <ItemForm onAdd={handleAdd} />
```

### 🤔 예상해 보기
이름에 `와이드 데님`, 가격에 `59000` 을 치고 Enter를 누르면 요약 문장은 어떻게 될까요? (린넨 셔츠는 아직 안 산 상태라고 생각하세요)

### 🔍 결과 확인
목록 맨 아래에 `와이드 데님 59,000원` 이 생기고, 요약은 `살 것 2개 · 남은 금액 98,000원` (39,000 + 59,000). 입력창 두 개가 비워져요. 이름이나 가격 중 하나라도 비었으면 아무 일도 안 일어나요.

### 한 줄씩 뜯어보기
| 코드 | 뜻 |
|---|---|
| `useState('')` 두 개 | 입력 중인 글자는 **폼에서만** 쓰니 폼이 가져요 (Day 15 TodoForm 과 같아요) |
| `trimmed === '' \|\| price === ''` | 둘 중 **하나라도** 비었으면 (`\|\|` = 또는, Day 02) |
| `Number(price)` | `'59000'`(글자) → `59000`(숫자) |
| `onAdd(trimmed, Number(price))` | 부모에게 "이 이름·가격으로 추가해 줘". 실제 추가는 데이터 주인 App 이 해요 |

### 💥 일부러 틀려 보기 — 숫자인 줄 알았는데 글자
ItemForm 의 `onAdd(trimmed, Number(price));` 를 `onAdd(trimmed, price);` 로 바꾸고 저장한 뒤, `양말` / `5000` 을 추가해 보세요.

(린넨 셔츠를 안 산 상태라면) 요약이 `남은 금액 390005000원` 처럼 **이상한 숫자**가 되고, 양말 줄의 가격도 `5000원` 처럼 쉼표가 없어요. 오류 메시지는 없어요.
`type="number"` 입력창이어도 `event.target.value` 는 **글자** `'5000'` 이에요. 그래서 `39000 + '5000'` 이 덧셈이 아니라 **글자 이어 붙이기**가 됐어요. (Day 01 `+` 의 두 얼굴) `Number(price)` 로 돌려 두세요.
> react.dev의 `<input>` 문서 예제도 `type="number"` 입력값을 `Number(age)` 로 바꿔서 계산해요.

### 🔧 바꿔보기
- ItemForm 의 `setName('');` 줄 앞에 `//` 를 붙여 보세요. 추가한 뒤 이름 입력창은 그대로, 가격만 비워져요. 같은 물건을 여러 개 적을 때 편하겠죠? 확인했으면 `//` 를 지워 두세요.

### ✍️ 따라 치기 — Step 5. 빈 목록과 완료 메시지
`src/App.jsx` 의 `</ul>` **바로 아래에** 두 줄을 칩니다.

```jsx
      {items.length === 0 && <p className="empty">메모가 비었어요. 살 것을 적어 볼까요?</p>}
      {items.length > 0 && leftItems.length === 0 && <p className="done-msg">다 샀어요! 🎉</p>}
```

### 🔍 결과 확인
- 모든 줄을 체크 → 파란 글씨 `다 샀어요! 🎉`
- 모든 줄을 삭제 → `메모가 비었어요. 살 것을 적어 볼까요?` (이때 `다 샀어요!` 는 안 보여요)

### 💡 왜 조건이 두 개일까?
`leftItems.length === 0` 만 쓰면 **목록이 텅 빈 때**에도 "다 샀어요"가 떠요. 산 게 아니라 적은 게 없는 건데 말이죠. 그래서 "항목이 **있고**, 남은 게 0개"일 때만 보여 줘요.

🎉 **완성!** 오늘 만든 앱 하나에 Day 12(props·컴포넌트), Day 13(state·이벤트), Day 14(조건부·목록), Day 15(폼·불변성·끌어올리기)가 모두 들어 있어요.

---

## 실습 과제

### 기본 과제 — 디자인 피드백 보드
팀원이 남긴 시안 피드백을 모으고, 해결한 것을 체크하는 보드예요.

1. 강의 자료 `exercises/` 폴더를 **통째로 복사**해 `react-basic` 안에 `day15a-exercise` 로 두고 VS Code로 엽니다.
2. 터미널에서 `npm install` → `npm run dev`.
3. `// TODO` 를 **번호 순서대로** 채웁니다. TODO 주석은 지우지 말고 그 아래에 쳐요. (CSS는 준비돼 있어요)

할 일 요약:
1. `App.jsx` — `useState` import + `feedbacks` state (처음 3개)
2. `App.jsx` — `selectedFilter` state + `visibleFeedbacks`·`openCount` **계산**
3. `App.jsx` — `handleAdd`(전개) · `handleToggle`(map) · `handleDelete`(filter) 채우기
4. `App.jsx` — 요약 문장의 전체 개수(4-1) + 거르기 버튼 3개와 `is-active`(4-2)
5. `FeedbackForm.jsx` — state 2개(5-1) · 제출 처리(5-2) · 제어 입력창(5-3)
6. `FeedbackItem.jsx` — 해결 여부에 따른 class(6-1)와 버튼 글자(6-2)

**확인 방법**: 처음 `미해결 2개 / 전체 3개`. `민지` / `여백이 좁아요` 를 남기면 `미해결 3개 / 전체 4개`. `해결` 버튼 → 왼쪽 띠가 초록색 + 취소선 + 버튼이 `다시 열기`. `해결` 거르기 버튼 → 해결한 것만.

### 도전 과제 — 피드백 고치기
`exercises/challenge.md` 를 읽고 직접 설계해 보세요. (힌트만 있어요!)
- `고치기` → 입력창으로 바뀌고 `저장` 으로 반영
- 거르기 버튼마다 다른 빈 목록 문구

정답은 `solutions/` 폴더에 있어요(`npm install` → `npm run dev`). **먼저 스스로 끝까지 해 본 다음** 비교하세요.

---

## 자주 나는 오류

| 증상 (실제 메시지) | 원인 | 해결 |
|---|---|---|
| 화면이 하얗고 콘솔: `Uncaught ReferenceError: handleToggle is not defined` | 함수를 만들기 전에 props로 넘김, 또는 이름 오타 | 그 함수를 App 안(return 위)에 만들기. 넘기는 이름과 만든 이름을 똑같이 |
| 콘솔: `Each child in a list should have a unique "key" prop.` | `map` 결과에 `key` 가 없음 | `<ItemRow key={item.id} ... />` |
| 화면이 하얗고 콘솔: `Uncaught Error: Too many re-renders. ...` | `onClick={onDelete(item.id)}` 처럼 바로 실행 | `onClick={() => onDelete(item.id)}` |
| 입력창에 글자가 안 쳐짐 + 콘솔: ``You provided a `value` prop to a form field without an `onChange` handler. ...`` | `value` 만 있고 `onChange` 가 없음 | `onChange={(event) => setName(event.target.value)}` |
| 추가를 누르면 화면이 깜빡이고 입력한 글이 사라짐 (오류 없음) | `event.preventDefault()` 빠뜨림 | 제출 함수 첫 줄에 `event.preventDefault();` |
| 금액이 `390005000원` 처럼 이상함 (오류 없음) | 입력창 글자를 숫자로 안 바꿈 | `Number(price)` |
| 화면은 그대로이고 `추가` 를 눌러도 반응 없음 + 콘솔: `Uncaught TypeError: onAdd is not a function` | `<ItemForm />` 에 `onAdd` 를 안 넘김 | `<ItemForm onAdd={handleAdd} />` |
| 체크했는데 요약 숫자가 안 바뀜 | 남은 개수를 따로 state로 만들어 놓고 같이 안 바꿈 | 계산값으로: `const leftItems = items.filter(...)` |

## 오늘의 체크리스트 (자기 점검표)
아래를 **남에게 설명할 수 있으면** ✔ 하세요. ✘ 가 남으면 옆의 회차 README를 다시 보고, 강사에게 질문하세요.
- [ ] props 기본값과 `children` 을 쓸 수 있다 (Day 12)
- [ ] `setCount(count + 1)` 을 두 번 불러도 1만 오르는 이유를 말할 수 있다 (Day 13)
- [ ] `onClick={함수()}` 가 왜 무한 반복이 되는지 말할 수 있다 (Day 13)
- [ ] `&&` 왼쪽에 숫자를 두면 생기는 문제를 안다 (Day 14)
- [ ] `map` 에 `key` 를 왜 붙이는지 말할 수 있다 (Day 14)
- [ ] `value` + `onChange` 로 입력창을 제어하고, 숫자 입력은 `Number()` 로 바꾼다 (Day 15)
- [ ] 배열 state를 `[...]` · `map` · `filter` 로 새로 만들어 바꾼다 (Day 15)
- [ ] 여러 컴포넌트가 쓰는 state는 공통 부모에, 계산할 수 있는 값은 계산으로 둔다 (Day 15·오늘)

---

## 오늘 작업 커밋하기

React 단원에서는 **프로젝트 폴더 하나 = Git 저장소 하나**예요. 오늘 만든 `day15a-review` 폴더를 저장소로 만들어 GitHub에 올립니다. (`react-basic` 폴더에서는 `git init` 을 하지 않아요.)

> 커밋 메시지는 `feat:`(기능 추가), `fix:`(고침), `style:`(모양), `docs:`(문서) 이름표로 시작해요.

**1. 저장소 만들고 첫 커밋** — 개발 서버 터미널은 그대로 두고 **새 터미널**(`+`)을 엽니다. 먼저 프로젝트 폴더로 들어가요.

```bash
cd day15a-review
git init
git add .
git commit -m "feat: 쇼핑 메모 앱으로 React 기초 복습"
```

- 줄 앞에 `day15a-review` 가 보이는 상태에서 `git init` 을 쳐야 해요.
- `warning: in the working copy of '...', LF will be replaced by CRLF` 는 Windows 줄바꿈 안내라 **무시해도 괜찮아요.**

**2. GitHub에 빈 저장소 만들기** — **New repository** → 이름 `day15a-review` → **Add a README file 옵션은 끈 채로** → **Create repository**.

**3. 연결하고 올리기** (`내아이디` 는 여러분 GitHub 아이디로)

```bash
git remote add origin https://github.com/내아이디/day15a-review.git
git branch -M main
git push -u origin main
```

GitHub 저장소 페이지에 `src`, `package.json` 이 보이고 **`node_modules` 는 없으면** 성공!

> 과제 폴더(`day15a-exercise`)는 강사가 제출 방법을 따로 안내하면 그대로 따르세요.

## 다음 시간 예고
오늘까지 데이터를 **코드 안에** 직접 썼어요. 다음 시간(Day 16)에는 `useEffect` 와 `fetch` 로 `products.json` 을 **불러오고**, Day 08 상품 카드 목록 앱을 React로 다시 만들어요. 오늘 쓴 `formatPrice`, `map` + `key`, `filter` 로 거르기, 계산값 `visibleProducts` 가 그대로 나와요.
