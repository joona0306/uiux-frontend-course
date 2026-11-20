# React 복습 ① state·props·폼

> 📅 과정 107~108일차 · [218일 목차](../../README.md)

> 🤖 **AI 사용**: 🔴 따라 치기·실습 과제는 **AI 없이** · 🟡 막히면 "정답 코드 말고 **힌트만** 줘"로 묻기 · 🟢 도전 과제는 AI를 써도 돼요. 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 내 것이에요 ([왜?](../../00-web/w01-start/README.md#ai를-쓰는-규칙))

> ⏱ **수업 시간**(예정): 이 회차는 **이틀**이에요(하루 4교시, 교시마다 수업 50분 + 쉬는 시간 10분). 강사 설명 총 78분 · 훈련생 실습 총 322분 = 수업 400분. 어느 날 몇 교시에 하는지는 절 제목 아래 `[첫날 N교시]` 를 보세요. 늦어져도 괜찮아요 — 기본 과제까지가 목표예요

> Day 11~15에서 배운 React 기초를 **한 장의 표**로 다시 보고, **손으로 결과를 맞혀 보는 문제**를 푼 다음, 작은 앱 하나를 처음부터 만들며 몸에 붙여요.
> Figma로 치면 지금까지 만든 컴포넌트·Variant·프로토타입 연결을 **한 화면에 다시 모아 점검하는 날**이에요. 내일(Day 16)은 상품 앱을 React로 다시 만드니까, 오늘 막힌 곳을 꼭 풀고 가요.

> ✍️ **오늘의 약속**: 코드는 복사하지 말고 **직접 쳐 보세요.** 오타가 나고 그걸 고치는 과정이 공부입니다.
> 막히면 `examples/` 폴더의 완성본과 **한 줄씩** 비교해 보세요. 파일 안의 `===== Step 번호. 제목 =====` 주석이 이 문서의 Step과 같아요.
> 💾 코드를 여러 조각으로 나눠 칠 때, 조각을 다 치기 전에 저장하면 오류 창이 뜰 수 있어요. 마지막 조각까지 치고 저장하면 사라져요.
> 📘 오늘은 Day 11~15에서 쓴 타입을 **다시 써 보는 날**이에요. 새 표기는 하나, 실무에서 자주 보는 `interface` 를 Step 1에서 직접 써 봐요. 헷갈리는 표기는 [실무 TS 읽기 사전](../../docs/shared/ts-reading.md)에서 찾아보세요.

## 오늘의 목표

> ⏱ [첫날 1교시] 강사 설명 3분

- [ ] 코드만 보고 화면과 콘솔에 무엇이 나올지 **먼저 말한 뒤** 확인할 수 있다.
- [ ] props·state·이벤트·조건부·목록·폼을 한 앱 안에서 함께 쓸 수 있다.
- [ ] 여러 컴포넌트가 쓰는 데이터를 공통 부모에 두고, 계산할 수 있는 값은 state로 만들지 않을 수 있다.
- [ ] 데이터 타입(`type Item`)·props 타입·함수 props 타입을 직접 적고, `npm run build` 의 타입 오류를 읽고 고칠 수 있다.

## 오늘 쓰는 말 (용어 사전)

> ⏱ [첫날 1교시] 강사 설명 5분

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
| 타입 표기 `: string` · 추론 | 값 뒤에 `: 타입` 으로 모양 적기. 처음값으로 알 수 있으면 TS가 알아서 정해요(추론) | Day 11 |
| `npm run build` 의 타입 검사 | `tsc -b` 가 먼저 돌며 타입 오류를 찾아요. `npm run dev` 는 타입을 검사하지 않아요 | Day 11 |
| `type 이름Props = { ... }` | 컴포넌트가 받는 props의 모양. 선택 props 는 `?:` | Day 12 |
| `'primary' \| 'secondary'` (유니언) | 정해 둔 값 **중 하나**만 되는 타입. Figma Variant 값 고르기와 같아요 | Day 12 |
| `useState<타입>(처음값)` | 처음값만으로 모양을 알 수 없을 때(빈 배열 등) 꺾쇠로 타입 알려 주기 | Day 13 |
| `(id: string) => void` | 함수 props의 모양: 글자를 받고, 돌려주는 값 없음 | Day 13·15 |
| `Product[]` / `src/types.ts` | 타입 이름 뒤 `[]` = 그 타입들의 배열. 함께 쓰는 타입은 `types.ts` 에 | Day 14 |
| `SubmitEvent<HTMLFormElement>` · `ChangeEvent<HTMLInputElement>` | JSX 밖으로 뺀 이벤트 함수의 `event` 타입 | Day 15 |

---

## 준비하기

> ⏱ [첫날 1교시] 강사 설명 총 4분 · 훈련생 실습 총 8분 (합계 12분)

1. VS Code로 `react-basic` 폴더를 열고, 어제 개발 서버가 켜져 있으면 `Ctrl + C` 로 끕니다.
2. 오늘 프로젝트를 만들고 켭니다. (`Which linter to use?` → **Oxlint**, `Install with npm and start now?` → **No**)

```bash
npm create vite@latest day15a-review -- --template react-ts
cd day15a-review
npm install
npm run dev
```

3. 첫 화면 비우기 (Day 15와 같은 순서)
   - `src/App.tsx` 를 열어 내용을 **먼저 전부 지우고 저장** → 그다음 `src/App.css` 삭제 (순서가 바뀌면 App.tsx 가 지워진 App.css 를 찾느라 오류 창이 떠요. 비운 동안 화면이 하얀 건 정상이에요)
   - `src/index.css` 는 내용을 모두 지우고 강의 자료 `examples/src/index.css` 를 **통째로 복사해 붙여 넣기** (오늘 주제는 CSS가 아니라서 미리 준비했어요)
   - `src/components` 폴더 만들기

```
day15a-review/
└─ src/
   ├─ components/     ← Step 1·2·4에서 Summary.tsx, ItemRow.tsx, ItemForm.tsx
   ├─ App.tsx         ← Step 1에서 새로 써요
   ├─ index.css       ← examples/src/index.css 내용
   ├─ main.tsx        ← 그대로 (고치지 않아요)
   ├─ types.ts        ← Step 1에서 만들어요 (메모 한 줄의 모양 Item)
   └─ utils.ts        ← Step 1에서 만들어요 (formatPrice)
```

---

> 🔴 여기부터 실습 과제까지 **따라 치기는 AI 없이** · 막히면 🟡 "정답 말고 **힌트만** 줘"

## 1. 한눈에 보는 Day 11~15

> ⏱ [첫날 1교시] 강사 설명 20분

먼저 표를 **소리 내어 읽듯이** 훑어보세요. "이건 설명할 수 있다"에 ✔, "헷갈린다"에 ✘ 를 표시해 두면, 아래 문제를 풀 때 어디를 다시 볼지 알 수 있어요.

| 하고 싶은 것 | React에서 쓰는 모양 | Figma로 치면 | ✔/✘ |
|---|---|---|---|
| 화면 조각 만들기 | `function Card() { return (...); }` | 메인 컴포넌트 | |
| 조각 쓰기 | `<Card />` | 인스턴스 놓기 | |
| 값 넘기기 | `<Card title="공지" />` → `function Card({ title }: CardProps)` | 인스턴스 속성 패널 | |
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

TypeScript 쪽도 한 장으로 모아 보면 이래요.

| 하고 싶은 것 | TypeScript 모양 | 배운 곳 | ✔/✘ |
|---|---|---|---|
| 값의 타입 적기 / 맡기기 | `const name: string = '민지';` / `const price = 39000;`(추론) | Day 11 | |
| props 모양 정하기 | `type CardProps = { title: string; size?: 'md' \| 'sm'; children: ReactNode };` | Day 12 | |
| 타입만 가져오기 | `import type { ReactNode } from 'react';` | Day 12 | |
| 빈 배열 state | `useState<string[]>([])` | Day 13 | |
| 함수 props | `onClick: () => void` / `onAdd: (text: string) => void` | Day 13·15 | |
| 버튼 이벤트 함수 | `function handleClick(event: MouseEvent<HTMLButtonElement>)` | Day 13 | |
| 데이터 모양 | `src/types.ts` 의 `Product`, `Product[]`, `Category` | Day 14 | |
| 폼 이벤트 함수 | `event: SubmitEvent<HTMLFormElement>`, `event: ChangeEvent<HTMLInputElement>` | Day 15 | |
| 타입 검사 | `npm run build` → `src/App.tsx:줄:칸 - error TS번호: 설명` 읽기 | Day 11 | |

> 💡 오늘 새로 정리하는 원칙 하나: **계산할 수 있는 값은 state로 만들지 않는다.** react.dev "Choosing the State Structure" 문서의 "Avoid redundant state(겹치는 state 피하기)" 원칙이에요. Day 14의 `visibleProducts`, Day 15의 `remainingCount` 가 모두 이 원칙대로 **계산**한 값이었어요.

---

## 2. 손으로 풀어 보는 문제

> ⏱ [첫날 1~2교시] 훈련생 실습 30분

코드는 **읽기만 하세요.** 공책에 "화면에 무엇이, 콘솔에 무엇이" 나올지 **먼저 적은 다음** 정답을 여세요. 맞힌 개수보다 **왜 그런지 말할 수 있는지**가 중요해요.

### 🤔 예상해 보기 — 문제 1. props 기본값

⏱ 훈련생 실습 3분

```tsx
type BadgeProps = {
  label: string;
  color?: 'gray' | 'red';
};

function Badge({ label, color = 'gray' }: BadgeProps) {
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
첫 번째는 `color` 를 안 넘겼으니 **기본값** `'gray'` 가 쓰였어요. (Day 12 기본값) `color?:` 의 `?` 덕분에 안 넘겨도 타입 오류가 없고, `'gray' | 'red'` 라서 `color="blue"` 를 넘기면 `npm run build` 가 막아요.
</details>

### 🤔 예상해 보기 — 문제 2. children

⏱ 훈련생 실습 3분

```tsx
import type { ReactNode } from 'react';

type CardProps = {
  title: string;
  children: ReactNode;
};

function Card({ title, children }: CardProps) {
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

⏱ 훈련생 실습 3분

```tsx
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

⏱ 훈련생 실습 3분

```tsx
const cartCount = 0;

return <div>{cartCount && <p>장바구니에 {cartCount}개</p>}</div>;
```
화면에는 무엇이 보일까요?

<details>
<summary>정답 보기</summary>

숫자 **`0`** 이 보여요. `&&` 는 왼쪽이 거짓 같은 값이면 **왼쪽 값 자체**를 돌려주는데, React는 `false` 는 안 그리지만 숫자 `0` 은 그려요. 그래서 `{cartCount > 0 && ...}` 처럼 **참/거짓이 나오는 비교식**을 써요. (Day 14 틀려 보기)
</details>

### 🤔 예상해 보기 — 문제 5. 인스턴스마다 따로인 state

⏱ 훈련생 실습 3분

```tsx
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

⏱ 훈련생 실습 3분

```tsx
<button type="button" onClick={handleDelete(todo.id)}>삭제</button>
```
`handleDelete` 안에서는 `setTodos(...)` 를 불러요. 저장하면 어떻게 될까요?

<details>
<summary>정답 보기</summary>

화면이 하얘지고 콘솔에 `Uncaught Error: Too many re-renders. React limits the number of renders to prevent an infinite loop.`
괄호를 붙이면 **그리는 도중에 바로 실행** → state 바뀜 → 다시 그림 → 또 실행… 끝없이 돌아요. 인자를 넘길 때는 `onClick={() => handleDelete(todo.id)}` 처럼 **화살표 함수로 감싸요.** (Day 13·15)
</details>

### 🤔 예상해 보기 — 문제 7. push 로 추가하면?

⏱ 훈련생 실습 3분

```tsx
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

⏱ 훈련생 실습 3분

상품 목록 화면이 있어요. 맨 위 `Header` 컴포넌트에는 `장바구니 3` 숫자가, 각 `ProductCard` 에는 `담기` 버튼이 있어요. 둘 다 `App` 안에 있어요.
"장바구니에 담긴 개수" state는 **어느 컴포넌트**에 두어야 할까요? ① Header ② ProductCard ③ App

<details>
<summary>정답 보기</summary>

**③ App.** Header는 개수를 **보여 주고**, ProductCard는 개수를 **바꿔요.** 둘 다 같은 데이터가 필요하니 **가장 가까운 공통 부모**(App)가 갖고, Header에는 값을, ProductCard에는 `onAdd` 같은 함수를 props로 내려 줘요. (Day 15 state 끌어올리기) 내일모레 React 실습에서 진짜로 만들어 봐요.
</details>

### 🤔 예상해 보기 — 문제 9. state로 만들까, 계산할까?

⏱ 훈련생 실습 3분

할 일 목록에서 "남은 개수"를 보여 주려고 두 사람이 이렇게 썼어요. 어느 쪽이 좋을까요?
```tsx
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

### 🤔 예상해 보기 — 문제 10. 빈 배열로 시작한 state

⏱ 훈련생 실습 3분

```tsx
const [tags, setTags] = useState([]);

function handleAdd() {
  setTags([...tags, 'React']);
}
```
`npm run dev` 화면은 잘 돌아가요. 그런데 `npm run build` 를 하면 어떻게 될까요? 어떻게 고칠까요?

<details>
<summary>정답 보기</summary>

타입 오류로 빌드가 멈춰요. (실제 메시지, 줄·칸 숫자는 파일마다 달라요)
```
error TS2322: Type 'string' is not assignable to type 'never'.
```
처음값이 빈 배열 `[]` 뿐이라 TS가 "아무것도 못 들어가는 배열(`never[]`)"로 추론했어요. 그래서 `'React'`(글자)를 넣을 자리가 없어요. **빈 배열로 시작하는 state는 타입을 꼭 적어요**: `useState<string[]>([])`. (Day 13)
</details>

> 📝 **채점해 보기**: 10문제 중 몇 개를 맞혔나요? 틀린 문제 옆에 그 회차 번호(Day 12~15)를 적고, 아래 실습을 하면서 같은 코드를 다시 만나면 동그라미를 쳐 보세요.

---

## 3. 작은 실습 — 쇼핑 메모 앱

> ⏱ [첫날 2교시~둘째 날 2교시] 강사 설명 총 33분 · 훈련생 실습 총 161분 (합계 194분)

### 개념 이해

⏱ 강사 설명 7분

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
App  ← items (state, Item[]), handleAdd, handleToggle, handleDelete
 │      leftItems, leftTotal (계산값)
 ├─ Summary   (props: count, total)            state 없음
 ├─ ItemForm  (props: onAdd)                   name, price (입력 중 글자)
 └─ ItemRow × 개수 (props: item, onToggle, onDelete)   state 없음
```

타입도 설계 단계에서 같이 정해요. 데이터 모양은 하나(`Item`), 나머지는 props 모양이에요.

| 이름 | 모양 |
|---|---|
| `Item` (`types.ts`) | `{ id: string; name: string; price: number; bought: boolean }` |
| `SummaryProps` | `{ count: number; total: number; label?: string }` (오늘은 `interface` 로 적어 봐요) |
| `ItemRowProps` | `{ item: Item; onToggle: (id: string) => void; onDelete: (id: string) => void }` |
| `ItemFormProps` | `{ onAdd: (name: string, price: number) => void }` |

### ✍️ 따라 치기 — Step 1. 화면 뼈대와 Summary 컴포넌트

⏱ 훈련생 실습 37분

① `src/types.ts` 를 새로 만들고 칩니다. 메모 한 줄의 모양이에요. (id 는 Step 4의 `crypto.randomUUID()` 와 맞춰 **글자**)

```ts
export type Item = {
  id: string;
  name: string;
  price: number;
  bought: boolean;
};
```

② `src/utils.ts` 를 새로 만들고 칩니다. (Day 14와 같은 가격 모양 도구)

```ts
export const formatPrice = (price: number) => `${price.toLocaleString('ko-KR')}원`;
```

③ `src/components/Summary.tsx` 를 새로 만들고 칩니다.

```tsx
import { formatPrice } from '../utils.ts';

interface SummaryProps {
  count: number;
  total: number;
  label?: string;
}

function Summary({ count, total, label = '살 것' }: SummaryProps) {
  return (
    <p className="summary">
      {label} {count}개 · 남은 금액 {formatPrice(total)}
    </p>
  );
}

export default Summary;
```

④ `src/App.tsx` 에 위쪽을 칩니다.

```tsx
import { useState } from 'react';
import type { Item } from './types.ts';
import Summary from './components/Summary.tsx';

function App() {
  const [items, setItems] = useState<Item[]>([
    { id: '1', name: '린넨 셔츠', price: 39000, bought: false },
    { id: '2', name: '캔버스 토트백', price: 29000, bought: true },
  ]);
```

**바로 아래에** 계산값 두 개를 칩니다.

```tsx
  const leftItems = items.filter((item) => !item.bought);
  let leftTotal = 0;
  for (const item of leftItems) {
    leftTotal += item.price;
  }
```

**바로 아래에** return 과 마무리를 칩니다.

```tsx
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

⏱ 훈련생 실습 2분

`쇼핑 메모` 제목 아래에 회색 글씨 `살 것 1개 · 남은 금액 39,000원`. (토트백은 `bought: true` 라 빠졌어요.)

### 한 줄씩 뜯어보기

⏱ 강사 설명 10분

| 코드 | 뜻 |
|---|---|
| `items.filter((item) => !item.bought)` | 아직 **안 산** 것만 남긴 새 배열 (`!` = 아니면) |
| `let leftTotal = 0;` | 더해 갈 값이라 `let`. 0에서 시작 |
| `for (const item of leftItems)` | 안 산 것을 하나씩 꺼내 반복 (Day 04) |
| `leftTotal += item.price;` | `leftTotal = leftTotal + item.price;` 의 줄임 |
| `<Summary count={...} total={...} />` | 계산한 값을 props로 내려 주기. Summary는 **보여 주기만** 해요 |
| `interface SummaryProps { ... }` | `type SummaryProps = { ... };` 와 거의 같은 일을 하는 **다른 표기**. `=` 와 끝의 `;` 없이 바로 `{` 를 써요. 팀 프로젝트·AI가 준 코드에서 아주 자주 만나요 (Day 26에서 더 써요) |
| `label?: string` + `label = '살 것'` | `label` 은 안 넘겨도 되는 선택 props(`?`, Day 12), 안 넘기면 **기본값** `'살 것'` 이 들어가요. 그래서 App 에서 `label` 없이 써도 `살 것 1개 …` 로 보여요 |
| `useState<Item[]>([...])` | "`Item` 들의 배열" state. Step 4에서 새 항목을 넣을 때도 이 모양을 지켜야 해요 |
| `(price: number) =>` | 매개변수 타입. 돌려주는 값(글자)은 TS가 추론해요 |

> 💡 Step 1만 친 지금 `npm run build` 를 하면 `'setItems' is declared but its value is never read.`(TS6133) 오류가 나요. `setItems` 는 Step 3에서 쓰니 정상이에요. 확인은 `npm run dev` 화면으로 해요.

### 🔧 바꿔보기

⏱ 훈련생 실습 4분

- Step 1 ④의 `<Summary count={leftItems.length} total={leftTotal} />` 에 `label="남은 물건"` 을 더해 보세요. 요약이 `남은 물건 1개 · …` 로 바뀌죠? 지우면 다시 기본값 `살 것` 으로 돌아와요.
- Step 1 ④의 `캔버스 토트백` 줄에서 `bought: true` 를 `false` 로 바꾸면 요약 문장은? 먼저 말해 보고 확인하세요. (→ `살 것 2개 · 남은 금액 68,000원`) 확인했으면 `true` 로 돌려 두세요.

### ✍️ 따라 치기 — Step 2. 목록 그리기

⏱ 훈련생 실습 21분

① `src/components/ItemRow.tsx` 를 새로 만들고 칩니다.

```tsx
import { formatPrice } from '../utils.ts';
import type { Item } from '../types.ts';

type ItemRowProps = {
  item: Item;
};

function ItemRow({ item }: ItemRowProps) {
  return (
    <li className={item.bought ? 'item is-bought' : 'item'}>
      <span className="item-name">{item.name}</span>
      <span className="item-price">{formatPrice(item.price)}</span>
    </li>
  );
}

export default ItemRow;
```

② `src/App.tsx` 맨 위 import 들 **아래에** 한 줄 추가합니다.

```tsx
import ItemRow from './components/ItemRow.tsx';
```

③ `<Summary ... />` **바로 아래에** 목록을 칩니다.

```tsx
      <ul className="item-list">
        {items.map((item) => (
          <ItemRow key={item.id} item={item} />
        ))}
      </ul>
```

### 🤔 예상해 보기

⏱ 훈련생 실습 2분

`ItemRow` 는 자기가 배열의 몇 번째인지 모르는데, 두 줄은 각각 어떤 class를 갖게 될까요? 저장하기 전에 적어 보세요.

### 🔍 결과 확인

⏱ 훈련생 실습 3분

흰 줄 두 개: `린넨 셔츠 39,000원`, 그리고 회색 취소선의 `캔버스 토트백 29,000원`. 두 번째 줄만 `bought: true` 라서 `item is-bought` class를 받았어요. 각 `ItemRow` 는 **자기 `item` 만** 보고 모양을 정해요.

### 💥 일부러 틀려 보기 — key 를 빠뜨리면

⏱ 훈련생 실습 5분

③에서 `key={item.id}` 를 지우고 저장한 뒤, F12 → Console을 보세요.

```
Each child in a list should have a unique "key" prop.

Check the render method of `App`. See https://react.dev/link/warning-keys for more information.
```
- "목록의 각 항목에 겹치지 않는 `key` 가 있어야 해요"
- `Check the render method of App` → **App 컴포넌트의 `map`** 을 확인하라고 위치까지 알려 줘요.

화면은 멀쩡해 보여도, 항목을 지우거나 순서를 바꿀 때 React가 **어느 줄이 어느 줄인지** 헷갈려요. `key={item.id}` 를 다시 넣어 두세요. (Day 14)

### ✍️ 따라 치기 — Step 3. 구매 체크와 삭제

⏱ 훈련생 실습 20분

① `src/App.tsx` 에서 `for (...) { ... }` 반복 **아래에**(return 위) 함수 두 개를 칩니다.

```tsx
  function handleToggle(id: string) {
    setItems(items.map((item) => (item.id === id ? { ...item, bought: !item.bought } : item)));
  }

  function handleDelete(id: string) {
    setItems(items.filter((item) => item.id !== id));
  }
```

② 같은 파일의 `<ItemRow ... />` 줄에 함수 두 개를 props로 더 넘깁니다.

```tsx
          <ItemRow key={item.id} item={item} onToggle={handleToggle} onDelete={handleDelete} />
```

③ `src/components/ItemRow.tsx` 에서 받는 props를 늘립니다. 먼저 `type ItemRowProps = { ... };` 를 아래처럼 고치고(두 줄 추가),

```tsx
type ItemRowProps = {
  item: Item;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
};
```

`function ItemRow({ item }: ItemRowProps) {` 줄도 고칩니다.

```tsx
function ItemRow({ item, onToggle, onDelete }: ItemRowProps) {
```

> ②만 하고 ③을 안 하면 `npm run build` 가 `Property 'onToggle' does not exist on type 'IntrinsicAttributes & ItemRowProps'.`(TS2322) 처럼 "그런 props 는 약속에 없어요"라고 알려 줘요. **넘기는 쪽과 받는 쪽의 약속(타입)을 함께** 고쳐요.

④ 같은 파일의 `<span className="item-name">...</span>` 한 줄을 체크박스와 함께 `<label>` 로 감쌉니다.

```tsx
      <label className="item-label">
        <input type="checkbox" checked={item.bought} onChange={() => onToggle(item.id)} />
        <span className="item-name">{item.name}</span>
      </label>
```

⑤ `<span className="item-price">...</span>` **바로 아래에** 삭제 버튼을 칩니다.

```tsx
      <button className="delete-btn" type="button" onClick={() => onDelete(item.id)}>
        삭제
      </button>
```

### 🔍 결과 확인

⏱ 훈련생 실습 3분

- `린넨 셔츠` 체크 → 취소선 + 요약이 `살 것 0개 · 남은 금액 0원`
- `캔버스 토트백` 체크 해제 → `살 것 1개 · 남은 금액 29,000원` (린넨 셔츠도 체크된 상태라면)
- `삭제` → 그 줄만 사라지고 요약도 함께 바뀌어요.

**요약 숫자를 바꾸는 코드는 한 줄도 안 썼는데** 요약이 따라 바뀌었어요. `items` 가 바뀌어 다시 그릴 때 `leftItems`, `leftTotal` 을 **다시 계산**하니까요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 6분

| 코드 | 뜻 |
|---|---|
| `{ ...item, bought: !item.bought }` | 원래 항목을 펼쳐 복사하고 `bought` 만 뒤집은 **새 객체** |
| `items.filter((item) => item.id !== id)` | 누른 항목만 **빼고** 남긴 새 배열 |
| `onChange={() => onToggle(item.id)}` | 체크박스가 바뀌면 부모가 준 함수를 **이 항목 id** 와 함께 불러요 |
| `onToggle` / `handleToggle` | 받는 쪽 이름은 `on…`, 만드는 쪽 이름은 `handle…` (Day 15 약속) |
| `onToggle: (id: string) => void` | "id(글자)를 받고 돌려주는 값은 없는 함수". App 의 `handleToggle(id: string)` 과 모양이 같아서 넘길 수 있어요 |

### ✍️ 따라 치기 — Step 4. 입력 폼으로 추가하기

⏱ 훈련생 실습 40분

① `src/components/ItemForm.tsx` 를 새로 만들고 위쪽을 칩니다.

```tsx
import { useState } from 'react';
import type { SubmitEvent } from 'react';

type ItemFormProps = {
  onAdd: (name: string, price: number) => void;
};

function ItemForm({ onAdd }: ItemFormProps) {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
```

**바로 아래에** 제출 함수를 칩니다.

```tsx
  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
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

```tsx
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

```tsx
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

② `src/App.tsx` 맨 위 import 들 **아래에** 추가합니다.

```tsx
import ItemForm from './components/ItemForm.tsx';
```

③ `handleDelete` 함수 **아래에** 추가 함수를 칩니다.

```tsx
  function handleAdd(name: string, price: number) {
    const newItem = { id: crypto.randomUUID(), name, price, bought: false };
    setItems([...items, newItem]);
  }
```

④ return 안의 `<Summary ... />` **바로 아래에** 폼을 놓습니다.

```tsx
      <ItemForm onAdd={handleAdd} />
```

### 🤔 예상해 보기

⏱ 훈련생 실습 2분

이름에 `와이드 데님`, 가격에 `59000` 을 치고 Enter를 누르면 요약 문장은 어떻게 될까요? (린넨 셔츠는 아직 안 산 상태라고 생각하세요)

### 🔍 결과 확인

⏱ 훈련생 실습 3분

목록 맨 아래에 `와이드 데님 59,000원` 이 생기고, 요약은 `살 것 2개 · 남은 금액 98,000원` (39,000 + 59,000). 입력창 두 개가 비워져요. 이름이나 가격 중 하나라도 비었으면 아무 일도 안 일어나요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 7분

| 코드 | 뜻 |
|---|---|
| `useState('')` 두 개 | 입력 중인 글자는 **폼에서만** 쓰니 폼이 가져요 (Day 15 TodoForm 과 같아요) |
| `trimmed === '' \|\| price === ''` | 둘 중 **하나라도** 비었으면 (`\|\|` = 또는, Day 02) |
| `Number(price)` | `'59000'`(글자) → `59000`(숫자) |
| `onAdd(trimmed, Number(price))` | 부모에게 "이 이름·가격으로 추가해 줘". 실제 추가는 데이터 주인 App 이 해요 |
| `onAdd: (name: string, price: number) => void` | 함수 props 의 모양. 두 번째 값은 **숫자**여야 한다는 약속이에요 |
| `useState('')` 의 `price` | 처음값이 `''` 라 **글자(string)** 로 추론돼요. 입력창 값은 글자이니 맞는 모양이에요 |

### 💥 일부러 틀려 보기 — 숫자인 줄 알았는데 글자

⏱ 훈련생 실습 7분

ItemForm 의 `onAdd(trimmed, Number(price));` 를 `onAdd(trimmed, price);` 로 바꾸고 저장한 뒤, `양말` / `5000` 을 추가해 보세요.

(린넨 셔츠를 안 산 상태라면) 요약이 `남은 금액 390005000원` 처럼 **이상한 숫자**가 되고, 양말 줄의 가격도 `5000원` 처럼 쉼표가 없어요. 브라우저에는 오류 메시지가 **없어요.** `npm run dev` 는 타입을 검사하지 않으니까요.
`type="number"` 입력창이어도 `event.target.value` 는 **글자** `'5000'` 이에요. 그래서 `39000 + '5000'` 이 덧셈이 아니라 **글자 이어 붙이기**가 됐어요. (Day 01 `+` 의 두 얼굴)

이제 새 터미널에서 `npm run build` 를 쳐 보세요.

```
src/components/ItemForm.tsx:18:20 - error TS2345: Argument of type 'string' is not assignable to parameter of type 'number'.

18     onAdd(trimmed, price);
                      ~~~~~


Found 1 error in src/components/ItemForm.tsx:18
```

- `ItemForm.tsx:18:20` → 18번째 줄 20번째 칸, `price` 자리예요.
- `TS2345: Argument of type 'string' is not assignable to parameter of type 'number'.` → "글자(string)인 값을 숫자(number) 자리의 **인자**(함수에 넘기는 값)로 넣을 수 없어요." `ItemFormProps` 에 `price: number` 라고 약속해 뒀기 때문에 잡혔어요.

JavaScript였다면 화면에 이상한 숫자가 뜰 때까지 몰랐을 실수를, TypeScript는 **빌드에서 먼저** 알려 줘요. `Number(price)` 로 돌려 두고 `npm run build` 가 통과하는지 확인하세요.
> react.dev의 `<input>` 문서 예제도 `type="number"` 입력값을 `Number(age)` 로 바꿔서 계산해요.

### 🔧 바꿔보기

⏱ 훈련생 실습 4분

- ItemForm 의 `setName('');` 줄 앞에 `//` 를 붙여 보세요. 추가한 뒤 이름 입력창은 그대로, 가격만 비워져요. 같은 물건을 여러 개 적을 때 편하겠죠? 확인했으면 `//` 를 지워 두세요.

### ✍️ 따라 치기 — Step 5. 빈 목록과 완료 메시지

⏱ 훈련생 실습 6분

`src/App.tsx` 의 `</ul>` **바로 아래에** 두 줄을 칩니다.

```tsx
      {items.length === 0 && <p className="empty">메모가 비었어요. 살 것을 적어 볼까요?</p>}
      {items.length > 0 && leftItems.length === 0 && <p className="done-msg">다 샀어요! 🎉</p>}
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

- 모든 줄을 체크 → 파란 글씨 `다 샀어요! 🎉`
- 모든 줄을 삭제 → `메모가 비었어요. 살 것을 적어 볼까요?` (이때 `다 샀어요!` 는 안 보여요)

### 💡 왜 조건이 두 개일까?

⏱ 강사 설명 3분

`leftItems.length === 0` 만 쓰면 **목록이 텅 빈 때**에도 "다 샀어요"가 떠요. 산 게 아니라 적은 게 없는 건데 말이죠. 그래서 "항목이 **있고**, 남은 게 0개"일 때만 보여 줘요.

🎉 **완성!** 오늘 만든 앱 하나에 Day 12(props·컴포넌트), Day 13(state·이벤트), Day 14(조건부·목록), Day 15(폼·불변성·끌어올리기)가 모두 들어 있어요. 마지막으로 `npm run build` 가 `✓ built in ...` 으로 끝나는지 확인하세요. 타입 오류가 0개라는 뜻이에요.


---

## 실습 과제

> ⏱ [둘째 날 2~4교시] 훈련생 실습 109분

### 기본 과제 — 디자인 피드백 보드

⏱ 훈련생 실습 69분

> 🔴 **AI 없이** 해요 · 막히면 🟡 "정답 말고 **힌트만** 줘"

팀원이 남긴 시안 피드백을 모으고, 해결한 것을 체크하는 보드예요.

1. 강의 자료 `exercises/` 폴더를 **통째로 복사**해 `react-basic` 안에 `day15a-exercise` 로 두고 VS Code로 엽니다.
2. 터미널에서 `npm install` → `npm run dev`.
3. `// TODO` 를 **번호 순서대로** 채웁니다. TODO 주석은 지우지 말고 그 아래에 쳐요. (CSS와 데이터 모양 `src/types.ts` 는 준비돼 있어요. `Feedback`(피드백 하나)과 `FeedbackFilter`(`'전체' | '미해결' | '해결'`)를 먼저 읽어 보세요.)
4. 처음 상태에서도 `npm run build` 가 통과하도록 `console.log(...)` 줄과 `[]`, `0` 같은 **임시 값**을 넣어 두었어요(쓰지 않는 변수가 있으면 TS6133 오류가 나서요). 주석의 `← 다 채운 뒤 지우세요` 안내대로 지워요. `App.tsx` 위쪽의 `// const filters: FeedbackFilter[] = ...` 줄은 **TODO 4-2 를 할 때 맨 앞 `//` 를 지우고**, 맨 위 `import type { Feedback } from './types.ts';` 를 `import type { Feedback, FeedbackFilter } from './types.ts';` 로 고쳐요.

할 일 요약:
1. `App.tsx` — `useState` import + `useState<Feedback[]>` 로 `feedbacks` state (처음 3개)
2. `App.tsx` — `useState<FeedbackFilter>('전체')` 로 `selectedFilter` state + `visibleFeedbacks`·`openCount` **계산**
3. `App.tsx` — `handleAdd`(전개) · `handleToggle`(map) · `handleDelete`(filter) 채우기
4. `App.tsx` — 요약 문장의 전체 개수(4-1) + 거르기 버튼 3개와 `is-active`(4-2)
5. `FeedbackForm.tsx` — state 2개(5-1) · 제출 처리(5-2) · 제어 입력창(5-3)
6. `FeedbackItem.tsx` — 해결 여부에 따른 class(6-1)와 버튼 글자(6-2)

**확인 방법**: 다 채운 뒤 `npm run build` 가 오류 없이 끝나야 해요. 화면은 처음 `미해결 2개 / 전체 3개`. `민지` / `여백이 좁아요` 를 남기면 `미해결 3개 / 전체 4개`. `해결` 버튼 → 왼쪽 띠가 초록색 + 취소선 + 버튼이 `다시 열기`. `해결` 거르기 버튼 → 해결한 것만.

### 도전 과제 — 피드백 고치기

⏱ 훈련생 실습 20분

> 🟢 **AI 써도 돼요** — 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 해요

`exercises/challenge.md` 를 읽고 직접 설계해 보세요. (힌트만 있어요!)
- `고치기` → 입력창으로 바뀌고 `저장` 으로 반영 (props 가 늘면 `FeedbackItemProps` 타입도 함께)
- 거르기 버튼마다 다른 빈 목록 문구

정답은 `solutions/` 폴더에 있어요(`npm install` → `npm run dev`). **먼저 스스로 끝까지 해 본 다음** 비교하세요.

### 🤖 AI 실무 — checkpoint 되돌리기 연습 — /rewind

⏱ 훈련생 실습 20분

> 🟢 **AI 써요** — 이 회차의 🔴 과제(따라 치기·기본 과제·AI 코드 다루기)를 **AI 없이** 끝낸 뒤에 해요. 일하는 순서는 [AI 실무 7단계](../../docs/AI-실무-설계.md#ai-실무-7단계) 그대로예요. [로드맵](../../docs/AI-실무-설계.md#2-여섯-단계-로드맵)에서는 **4단계 · 에이전트 코딩(Claude Code)** 이에요.

> 💡 **체크포인트란?** Claude Code는 내가 요청할 때마다 **되돌리기 지점**을 자동으로 저장해요(최근 100개). `/rewind` 또는 `Esc` 두 번으로 코드·대화를 되돌려요. 단, 터미널 명령으로 바뀐 파일은 잡지 못하고 세션 안에서만 쓰는 **빠른 되돌리기**예요(서브에이전트가 고친 파일도 되돌아가지 않아요). `/rewind` 메뉴에서 **코드 복원·대화 복원·둘 다** 중에 골라요. 영구 기록은 git 커밋이에요.

| 도구 | AI 역할 | 오늘 익히는 실무 기술 |
|---|---|---|
| Claude Code (VS Code 터미널에서 `claude`) | 에이전트 | **체크포인트로 되돌리기**와 git의 차이 |

1. **맥락 주기**: (새 프로젝트 폴더라면 지난 회차 프로젝트의 `CLAUDE.md` 와 `.claude/` 폴더를 먼저 복사해 와요. Claude Code는 VS Code 터미널에서 **프로젝트 폴더로 이동한 뒤** `claude` 로 실행해요.) 작은 변경을 Claude Code에 맡겨요(예: 버튼 문구 바꾸기).
2. **요청(사양)**: 아래 순서대로 **한 칸씩** 입력해요.

   1) 먼저 이것만 입력해요.

   ```text
   버튼 문구를 "담기"로 바꿔 줘.
   ```

   2) 바뀐 것을 화면에서 확인한 뒤 이것을 입력하고, 나오는 메뉴에서 **코드 복원(Restore code)** 을 골라요.

   ```text
   /rewind
   ```

3. **검증**: 되돌린 뒤 파일이 원래대로인지 확인해요. "대화만 복원"을 고르면 파일은 그대로예요. 체크포인트는 **세션 안의 빠른 되돌리기**, 영구 기록은 git 커밋이라는 차이를 적어요.
4. **기록**: AI 사용 기록 3칸(맡긴 것 / 내가 고친 것 / 한 줄씩 설명할 수 있나?)을 채워요.

---

## AI 코드 다루기

> ⏱ [둘째 날 4교시] 강사 설명 총 2분 · 훈련생 실습 총 4분 (합계 6분)

> 🤖 **AI 사용**: 이 과제는 🔴 **AI 없이** 해요. 오늘은 AI 를 *쓰는* 게 아니라, AI 가 만든 코드를 **판단하는** 연습이에요.

AI 에게 "쇼핑 메모 목록을 TypeScript React 로 만들어 줘. 물건을 추가하고, 산 것을 체크할 수 있어야 해"라고 시킨 **것처럼 꾸민** 코드예요. 겉으로는 멀쩡해 보이지만 **틀린 곳이 4군데** 있어요. (어디인지는 비밀이에요!) 빌드가 잡아 주는 것도, 아무 도구도 잡아 주지 못하는 것도 있어요.

1. **예상** — `exercises/ai-draft/ShoppingDraft.tsx` 를 읽고, **실행하기 전에** `npm run build` 와 화면에서 무엇이 일어날지 공책에 적어요.
2. **찾기** — 오늘 만든 쇼핑 메모 앱(또는 `examples/` 를 복사한 프로젝트)의 `src/components/` 에 이 파일을 복사하고, `App.tsx` 에서 `<ShoppingDraft />` 를 불러 써요. `npm run build` 와 `npm run lint`, 화면 동작으로 틀린 곳을 찾아요.
3. **고치기** — 한 군데씩 고치고 다시 확인해요. 고치면 **다음 문제**가 나타날 수 있어요.
4. **설명** — 고친 줄마다 아래 표에 **한 줄**씩 적어요. (`any`·`!`·`as` 는 TS 검사를 끄거나 속이는 표기예요. [TS 읽기 표](../../docs/shared/ts-reading.md))

| 줄 | 무엇이 틀렸나 | 어떻게 고쳤나 | 왜 |
|---|---|---|---|
| | | | |
| | | | |
| | | | |
| | | | |

정답과 설명은 `solutions/ai-draft/` (`정답.md`, 고친 `ShoppingDraft.tsx`)에 있어요. **끝까지 해 본 다음** 비교하세요.
(`exercises/ai-draft/` 는 일부러 틀린 파일이라 `npm run lint` 에서 빠져 있어요.)

---

## 자주 나는 오류

> ⏱ [둘째 날 4교시] 강사 설명 8분

| 증상 (실제 메시지) | 원인 | 해결 |
|---|---|---|
| 화면이 하얗고 콘솔: `Uncaught ReferenceError: handleToggle is not defined` | 함수를 만들기 전에 props로 넘김, 또는 이름 오타 | 그 함수를 App 안(return 위)에 만들기. 넘기는 이름과 만든 이름을 똑같이 |
| 콘솔: `Each child in a list should have a unique "key" prop.` | `map` 결과에 `key` 가 없음 | `<ItemRow key={item.id} ... />` |
| 화면이 하얗고 콘솔: `Uncaught Error: Too many re-renders. ...` | `onClick={onDelete(item.id)}` 처럼 바로 실행 | `onClick={() => onDelete(item.id)}` |
| 입력창에 글자가 안 쳐짐 + 콘솔: ``You provided a `value` prop to a form field without an `onChange` handler. ...`` | `value` 만 있고 `onChange` 가 없음 | `onChange={(event) => setName(event.target.value)}` |
| 추가를 누르면 화면이 깜빡이고 입력한 글이 사라짐 (오류 없음) | `event.preventDefault()` 빠뜨림 | 제출 함수 첫 줄에 `event.preventDefault();` |
| 금액이 `390005000원` 처럼 이상함 (오류 없음) | 입력창 글자를 숫자로 안 바꿈 | `Number(price)` |
| 화면은 그대로이고 `추가` 를 눌러도 반응 없음 + 콘솔: `Uncaught TypeError: onAdd is not a function`. `npm run build` 에서는 `error TS2741: Property 'onAdd' is missing in type '{}' but required in type 'ItemFormProps'.` | `<ItemForm />` 에 `onAdd` 를 안 넘김 | `<ItemForm onAdd={handleAdd} />` |
| `npm run build`: `error TS2345: Argument of type 'string' is not assignable to parameter of type 'number'.` | 숫자 자리(`price: number`)에 입력창 글자를 그대로 넘김 | `Number(price)` |
| `npm run build`: `error TS2322: Type ... is not assignable to type 'IntrinsicAttributes & ItemRowProps'.` + `Property 'onToggle' does not exist on type ...` | props 를 넘겼는데 받는 쪽 `ItemRowProps` 에 그 칸이 없음 | `ItemRowProps` 에 `onToggle: (id: string) => void;` 추가 |
| `npm run build`: `error TS2322: Type 'string' is not assignable to type 'never'.` | `useState([])` 처럼 빈 배열만 주고 타입을 안 적음 | `useState<string[]>([])`, `useState<Item[]>([])` |
| `npm run build`: `error TS7006: Parameter 'id' implicitly has an 'any' type.` | 함수 매개변수에 타입을 안 적음 | `function handleDelete(id: string)` |
| `npm run build`: `error TS6133: '...' is declared but its value is never read.` | 만들어 놓고 아직 안 쓴 변수 (예: Step 1의 `setItems`) | 다음 Step에서 쓸 거라면 그대로, 필요 없으면 지우기 |
| 체크했는데 요약 숫자가 안 바뀜 | 남은 개수를 따로 state로 만들어 놓고 같이 안 바꿈 | 계산값으로: `const leftItems = items.filter(...)` |

## 오늘의 체크리스트 (자기 점검표)

> ⏱ [둘째 날 4교시] 훈련생 실습 5분

아래를 **남에게 설명할 수 있으면** ✔ 하세요. ✘ 가 남으면 옆의 회차 README를 다시 보고, 강사에게 질문하세요.
- [ ] props 기본값과 `children` 을 쓸 수 있다 (Day 12)
- [ ] `setCount(count + 1)` 을 두 번 불러도 1만 오르는 이유를 말할 수 있다 (Day 13)
- [ ] `onClick={함수()}` 가 왜 무한 반복이 되는지 말할 수 있다 (Day 13)
- [ ] `&&` 왼쪽에 숫자를 두면 생기는 문제를 안다 (Day 14)
- [ ] `map` 에 `key` 를 왜 붙이는지 말할 수 있다 (Day 14)
- [ ] `value` + `onChange` 로 입력창을 제어하고, 숫자 입력은 `Number()` 로 바꾼다 (Day 15)
- [ ] 배열 state를 `[...]` · `map` · `filter` 로 새로 만들어 바꾼다 (Day 15)
- [ ] 여러 컴포넌트가 쓰는 state는 공통 부모에, 계산할 수 있는 값은 계산으로 둔다 (Day 15·오늘)
- [ ] 데이터 타입(`type Item`)과 props 타입, 함수 props 타입(`(id: string) => void`)을 직접 적을 수 있다 (Day 12~15)
- [ ] 빈 배열 state에 `useState<타입[]>([])` 를 쓰는 이유를 말할 수 있다 (Day 13·오늘)
- [ ] `npm run build` 의 `파일:줄:칸 - error TS번호: 설명` 을 읽고 그 줄을 찾아 고칠 수 있다 (Day 11~15)

---

## 오늘 작업 커밋하기

> ⏱ [둘째 날 4교시] 훈련생 실습 5분

React 단원에서는 **프로젝트 폴더 하나 = Git 저장소 하나**예요. 오늘 만든 `day15a-review` 폴더를 저장소로 만들어 GitHub에 올립니다. (`react-basic` 폴더에서는 `git init` 을 하지 않아요.)

> 커밋 메시지는 `feat:`(기능 추가), `fix:`(고침), `style:`(모양), `docs:`(문서) 이름표로 시작해요.

**1. 저장소 만들고 첫 커밋** — 개발 서버 터미널은 그대로 두고 **새 터미널**(`+`)을 엽니다. 먼저 프로젝트 폴더로 들어가요.

```bash
cd day15a-review
git init
git add .
git commit -m "feat: 쇼핑 메모 앱으로 React 기초 복습"
```

- 커밋 전에 `npm run build` 가 오류 없이 끝나는지 먼저 확인해요.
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

> ⏱ [둘째 날 4교시] 강사 설명 3분

오늘까지 데이터를 **코드 안에** 직접 썼어요. 다음 시간(Day 16)에는 `useEffect` 와 `fetch` 로 `products.json` 을 **불러오고**, Day 08 상품 카드 목록 앱을 React로 다시 만들어요. 오늘 쓴 `formatPrice`, `map` + `key`, `filter` 로 거르기, 계산값 `visibleProducts` 가 그대로 나와요. 불러온 데이터에는 `useState<Product[]>([])` 처럼 타입을 붙여요.
