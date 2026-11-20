# Day 15. 폼 다루기 — 제어 컴포넌트와 state 끌어올리기

> 📅 과정 105~106일차 · [218일 목차](../../README.md)

> 🤖 **AI 사용**: 🔴 따라 치기·실습 과제는 **AI 없이** · 🟡 막히면 "정답 코드 말고 **힌트만** 줘"로 묻기 · 🟢 도전 과제는 AI를 써도 돼요. 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 내 것이에요 ([왜?](../../00-web/w01-start/README.md#ai를-쓰는-규칙))

> ⏱ **수업 시간**(예정): 이 회차는 **이틀**이에요(하루 4교시, 교시마다 수업 50분 + 쉬는 시간 10분). 강사 설명 총 87분 · 훈련생 실습 총 313분 = 수업 400분. 어느 날 몇 교시에 하는지는 절 제목 아래 `[첫날 N교시]` 를 보세요. 늦어져도 괜찮아요 — 기본 과제까지가 목표예요

> 입력창에 글자를 치면, 그 글자는 어디에 있을까요? Day 06에서는 필요할 때 `input.value` 를 **꺼내 읽었어요.**
> React에서는 입력창의 글자를 **처음부터 state에 담아 두고**, 화면은 state를 보여 주기만 해요. 이걸 **제어 컴포넌트**라고 불러요.
> 오늘은 입력·제출·추가·체크·삭제가 되는 **할 일 목록 앱**을 만들고, 여러 컴포넌트가 같은 데이터를 쓰는 법(**state 끌어올리기**)을 배웁니다.

> ✍️ **오늘의 약속**: 코드는 복사하지 말고 **직접 쳐 보세요.** 오타가 나고 그걸 고치는 과정이 공부입니다.
> 막히면 `examples/` 폴더의 완성본과 **한 줄씩** 비교해 보세요. (`examples/step5-add-todo/` 처럼 Step 번호별 폴더에 그 단계의 `src` 파일이 들어 있어요.)
> 💾 코드를 여러 조각으로 나눠 칠 때, 조각을 다 치기 전에 저장하면 오류 창이 뜰 수 있어요. 마지막 조각까지 치고 저장하면 사라져요.
> 📘 오늘 새로 쓰는 TypeScript 표기는 **이벤트 타입**(`SubmitEvent`, `ChangeEvent`), **객체 모양 타입**(`type Todo`), **함수 props 타입**(`onAdd: (text: string) => void`), **`children: ReactNode`** 로 층 줄이기, 실무에서 자주 보는 **`Partial`·`Omit`** 이에요. 처음 보는 표기는 [실무 TS 읽기 사전](../../docs/shared/ts-reading.md)에서 찾아보세요.

## 오늘의 목표

> ⏱ [첫날 1교시] 강사 설명 3분

- [ ] `value` + `onChange` 로 입력창을 state와 연결(제어 컴포넌트)할 수 있다.
- [ ] `onSubmit` 과 `event.preventDefault()` 로 폼 제출을 처리하고(이벤트 함수에 `SubmitEvent<HTMLFormElement>` 타입), `useState<Todo[]>` 배열 state에 항목을 추가·수정·삭제할 수 있다.
- [ ] 여러 컴포넌트가 함께 쓰는 state를 공통 부모로 끌어올리고, 함수를 props로 내려 주며 그 타입(`(text: string) => void`)을 적을 수 있다.

## 오늘 쓰는 말 (용어 사전)

> ⏱ [첫날 1교시] 강사 설명 5분

| 용어 | 쉬운 뜻 |
|---|---|
| 폼 (Form) | 입력창과 제출 버튼을 묶은 `<form>` (Day 06) |
| 제어 컴포넌트 (Controlled component) | 입력창에 보이는 값을 **state가 쥐고 있는** 입력창. `value={state}` + `onChange` |
| 층층이 넘기기 (prop drilling, 프롭 드릴링) | 중간 컴포넌트가 **자기는 안 쓰는** props 를 받아서 아래로 전달만 하는 것. 층이 깊어질수록 고치기 번거로워요 |
| `children` / `ReactNode` | 태그 사이에 넣은 내용(Day 12). 타입은 `ReactNode`(JSX에 넣을 수 있는 모든 것) |
| `onChange` | 입력창 값이 바뀔 때마다(글자 하나 칠 때마다) 실행. Day 06의 `input` 이벤트와 같아요 |
| `event.target.value` | 이벤트가 일어난 입력창(`target`)의 지금 글자 |
| `onSubmit` | 폼을 제출할 때(Enter, 제출 버튼) 실행 |
| `event.preventDefault()` | 브라우저의 **기본 동작**(제출 시 페이지 새로고침)을 막기 (Day 06) |
| `trim()` | 글자 앞뒤 빈칸을 잘라 낸 새 글자 |
| 불변성 (Immutability) | state 안의 배열·객체를 **직접 고치지 않고** 새로 만들어 바꾸는 규칙 |
| 전개 연산자 `...` | `[...todos, newTodo]` — 기존 배열을 펼쳐 넣고 새 항목을 붙인 **새 배열** (Day 04) |
| state 끌어올리기 (Lifting state up) | 여러 컴포넌트가 같이 쓰는 state를 **가장 가까운 공통 부모**로 옮기는 것 |
| 콜백 props | `onAdd={handleAdd}` 처럼 **함수**를 props로 넘기는 것. 자식이 부모에게 "이거 해 줘"라고 연락하는 창구 |
| `crypto.randomUUID()` | 겹치지 않는 긴 글자 id를 만들어 주는 브라우저 기능 (react.dev가 key용으로 권하는 방법 중 하나). 돌려주는 값은 **글자(string)** |
| `SubmitEvent<HTMLFormElement>` | "폼(`<form>`)을 제출할 때의 이벤트" 타입. 이벤트 함수를 JSX **밖으로** 뺄 때 `event` 에 직접 적어요 |
| `ChangeEvent<HTMLInputElement>` | "입력창(`<input>`) 값이 바뀔 때의 이벤트" 타입. `<textarea>` 라면 `ChangeEvent<HTMLTextAreaElement>` |
| `<...>` (꺾쇠) | 타입 안에 "어떤 태그의 이벤트인지", "무엇의 배열인지"처럼 **안에 들어갈 타입**을 알려 주는 자리. `useState<Todo[]>` 도 같은 모양 (Day 13) |
| `type Todo = { ... }` | 할 일 하나(객체)의 **모양 설명서**. `id` 는 글자, `text` 는 글자, `done` 은 참/거짓 |
| `Todo[]` | `Todo` 들의 배열 (Day 14의 `Product[]` 와 같은 모양) |
| `(text: string) => void` | **함수의 모양**: 글자 하나를 받고, 돌려주는 값은 없음(`void`, 보이드 = "비어 있음"). 함수를 props로 넘길 때 그 타입 |

---

## 준비하기

> ⏱ [첫날 1교시] 강사 설명 총 3분 · 훈련생 실습 총 6분 (합계 9분)

1. VS Code로 `react-basic` 폴더를 열고, 어제 개발 서버는 `Ctrl + C` 로 끕니다.
2. 오늘 프로젝트를 만들고 켭니다. (`Oxlint`, `No`)

```bash
npm create vite@latest day15-todo -- --template react-ts
cd day15-todo
npm install
npm run dev
```

3. 첫 화면 비우기
   - `src/App.tsx` 를 열어 내용을 **먼저 전부 지우고 저장** → 그다음 `src/App.css` 삭제 (순서가 바뀌면 App.tsx 가 지워진 App.css 를 찾느라 오류 창이 떠요. App.tsx 를 비운 동안 화면이 하얗게 되는 건 정상이에요. App.tsx 는 Step 1에서 새로 써요)
   - `src/index.css` 는 내용을 모두 지우고 강의 자료 `examples/index.css` 를 **통째로 복사해 붙여 넣기**
   - `src/components` 폴더 만들기 (Step 7에서 써요)

오늘 다 만들면 `src` 안은 이렇게 돼요.

```
day15-todo/src/
├─ components/
│  ├─ TodoForm.tsx   ← Step 7 (입력 폼)
│  ├─ TodoItem.tsx   ← Step 7 (할 일 한 줄)
│  └─ TodoPanel.tsx  ← Step 9 (흰 카드 껍데기, children)
├─ App.tsx           ← 오늘 계속 고치는 파일
├─ index.css         ← examples/index.css 복사
├─ main.tsx          ← 그대로 (고치지 않아요)
└─ types.ts          ← Step 4 (할 일 하나의 모양 Todo)
```

---

> 🔴 여기부터 실습 과제까지 **따라 치기는 AI 없이** · 막히면 🟡 "정답 말고 **힌트만** 줘"

## 1. 제어 컴포넌트 — 입력값을 state로

> ⏱ [첫날 1~2교시] 강사 설명 총 9분 · 훈련생 실습 총 28분 (합계 37분)

### 개념 이해

⏱ 강사 설명 4분

| | Day 06 (JS) | React (제어 컴포넌트) |
|---|---|---|
| 글자는 어디에? | 입력창 안 (`input.value`) | **state** (`text`) |
| 값을 읽을 때 | 필요할 때 `input.value` 를 꺼냄 | 언제나 `text` 를 보면 됨 |
| 값을 비울 때 | `input.value = ''` | `setText('')` |

```
사용자가 'R' 입력 → onChange → setText('R') → 다시 그리기 → <input value="R">
         ↑_____________________________________________________________|
                  화면에 보이는 값 = 항상 state 값
```

Figma로 비유하면 텍스트 레이어 내용이 **변수(Variable)에 연결**된 상태예요. 레이어에 직접 글자를 쓰는 게 아니라, 변수 값이 바뀌면 레이어가 따라 바뀌죠.

### ✍️ 따라 치기 — Step 1. 입력값을 state에 담기

⏱ 훈련생 실습 16분

`src/App.tsx` 의 내용을 **전부 지우고**, 먼저 위쪽을 칩니다.

```tsx
import { useState } from 'react';

function App() {
  const [text, setText] = useState('');

  return (
    <div className="page">
      <h1>할 일 목록</h1>
```

**바로 아래에** 입력창을 칩니다.

```tsx
      <input
        className="todo-input"
        type="text"
        placeholder="할 일을 입력하세요"
        value={text}
        onChange={(event) => setText(event.target.value)}
      />
```

**바로 아래에** 미리보기 문장과 마무리를 칩니다.

```tsx
      <p className="preview">
        입력한 글자: {text} ({text.length}자)
      </p>
    </div>
  );
}

export default App;
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

입력창에 `React` 를 쳐 보세요. 칠 때마다 아래 문장이 `입력한 글자: R (1자)` → … → `입력한 글자: React (5자)` 로 **실시간으로** 바뀌어요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 5분

| 코드 | 뜻 |
|---|---|
| `useState('')` | 처음엔 빈 글자. react.dev: 제어 입력창의 `value` 는 `undefined`/`null` 이 아니어야 해서 빈 글자 `''` 로 시작해요 |
| `value={text}` | 입력창에 보이는 글자 = state |
| `onChange={(event) => setText(event.target.value)}` | 글자가 바뀔 때마다 새 글자로 state 바꾸기 |

> 💡 **`event` 에 타입을 안 적었는데 괜찮을까요?** JSX 안에 **바로** 쓴 화살표 함수는 "input 의 onChange 자리"라는 걸 TS가 알아서, `event` 의 타입을 **추론**해 줘요(Day 11). VS Code에서 `event` 에 마우스를 올려 보면 `ChangeEvent<...>` 로 시작하는 타입이 보여요. 그래서 `event.target.value` 가 글자(string)라는 것도 TS가 알아요. `useState('')` 도 처음값이 `''` 라서 `text` 는 string 으로 추론돼요.

### 💥 일부러 틀려 보기

⏱ 훈련생 실습 3분

입력창의 `onChange={...}` 줄을 지우고 저장한 뒤, 입력창에 글자를 쳐 보세요. **아무것도 안 쳐져요!** 콘솔에는:

```
You provided a `value` prop to a form field without an `onChange` handler. This will render a read-only field. If the field should be mutable use `defaultValue`. Otherwise, set either `onChange` or `readOnly`.
```

"`value` 는 줬는데 `onChange` 가 없어서 **읽기 전용** 입력창이 됐어요"라는 뜻이에요. 화면에 보이는 값 = state인데, state를 바꾸는 사람이 없으니 글자가 안 바뀌는 거예요. `onChange` 줄을 다시 써 두세요.

### ✍️ 따라 치기 — Step 2. 입력값 지우기 버튼

⏱ 훈련생 실습 5분

`src/App.tsx` 의 `<input ... />` **바로 아래에**(`/>` 다음 줄) 버튼을 추가합니다.

```tsx
      <button className="btn btn-light" type="button" onClick={() => setText('')}>
        지우기
      </button>
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

글자를 치고 `지우기` 를 누르면 입력창과 미리보기가 **함께** 비워져요. 입력창을 직접 건드리지 않고 state만 `''` 로 바꿨는데요! 화면이 state를 따라오기 때문이에요.

---

## 2. 폼 제출하기

> ⏱ [첫날 2교시] 강사 설명 총 10분 · 훈련생 실습 총 22분 (합계 32분)

### 개념 이해

⏱ 강사 설명 4분

Enter 키로도 추가되게 하려면 `<form>` 으로 감싸요. 폼은 제출되면 **페이지를 새로고침**하는 기본 동작이 있어서, Day 06처럼 `preventDefault()` 로 막아요.

| Day 06 (JS) | React |
|---|---|
| `form.addEventListener('submit', (event) => {...})` | `<form onSubmit={handleSubmit}>` |
| `event.preventDefault();` | **똑같이** `event.preventDefault();` |

### ✍️ 따라 치기 — Step 3. 폼 제출 막고 값 쓰기

⏱ 훈련생 실습 11분

1. `src/App.tsx` 맨 위 `import { useState } from 'react';` **바로 아래에** 타입을 가져오는 줄을 추가합니다.

```tsx
import type { SubmitEvent } from 'react';
```

2. `const [text, setText] = useState('');` **바로 아래에** 제출 함수를 만듭니다.

```tsx
  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    console.log('추가할 할 일:', text);
    setText('');
  }
```

3. return 안에서 Step 2의 `지우기` 버튼과 `<p className="preview">...</p>` 를 **지웁니다.**
4. `<input ... />` 을 `<form>` 으로 감싸고, 그 안 맨 끝에 제출 버튼을 둡니다.

```tsx
      <form className="todo-form" onSubmit={handleSubmit}>
        <input
          ...(Step 1 그대로)...
        />
        <button className="btn" type="submit">
          추가
        </button>
      </form>
```

> `...(Step 1 그대로)...` 는 원래 있던 입력창 속성 다섯 줄을 그대로 두라는 뜻이에요. 감쌀 때 한 칸씩 들여쓰기만 해 주세요.

### 🔍 결과 확인

⏱ 훈련생 실습 2분

`React 복습` 을 치고 **Enter**(또는 `추가` 버튼)를 누르면 콘솔에 `추가할 할 일: React 복습` 이 찍히고 입력창이 비워져요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 4분

| 코드 | 뜻 |
|---|---|
| `import type { SubmitEvent } from 'react'` | React가 준비해 둔 **타입**만 가져오기 (Day 12의 `import type`) |
| `event: SubmitEvent<HTMLFormElement>` | "`event` 는 `<form>` 의 제출 이벤트예요." 함수를 JSX **밖에** 따로 만들면 TS는 이 함수가 어디에 쓰일지 몰라서 직접 적어 줘야 해요 |
| `<HTMLFormElement>` | 꺾쇠 안 = **어떤 태그**의 이벤트인지. `<form>` 은 `HTMLFormElement`, `<input>` 은 `HTMLInputElement`, `<button>` 은 `HTMLButtonElement` (Day 13) |

### 💥 일부러 틀려 보기 ① — 타입 오류

⏱ 훈련생 실습 6분

`function handleSubmit(event: SubmitEvent<HTMLFormElement>)` 에서 `: SubmitEvent<HTMLFormElement>` 부분을 지워 `function handleSubmit(event)` 로 만들고 저장하세요. 브라우저 화면은 **아무 문제 없이** 돌아가요. `npm run dev` 는 타입을 검사하지 않거든요. 개발 서버 터미널은 그대로 두고 **새 터미널**(`+`)에서 `cd day15-todo` → `npm run build` 를 쳐 보세요.

```
src/App.tsx:2:15 - error TS6196: 'SubmitEvent' is declared but never used.

2 import type { SubmitEvent } from 'react';
                ~~~~~~~~~~~

src/App.tsx:7:25 - error TS7006: Parameter 'event' implicitly has an 'any' type.

7   function handleSubmit(event) {
                          ~~~~~


Found 2 errors in the same file, starting at: src/App.tsx:2
```

- `src/App.tsx:7:25` → App.tsx **7번째 줄 25번째 칸** (Day 11에서 배운 읽는 법)
- `TS7006 ... Parameter 'event' implicitly has an 'any' type.` → "매개변수 `event` 가 슬그머니(implicitly) `any`(아무 타입이나 됨)가 됐어요." 타입을 모르면 검사를 못 하니 TS가 막아요.
- `TS6196 ... 'SubmitEvent' is declared but never used.` → "가져와 놓고 안 썼어요." 위 오류를 고치면 함께 사라져요.

`: SubmitEvent<HTMLFormElement>` 를 다시 써 두고 `npm run build` 가 `✓ built in ...` 으로 끝나는지 확인하세요.

### 💥 일부러 틀려 보기 ② — 새로고침

⏱ 훈련생 실습 3분

`event.preventDefault();` 줄 앞에 `//` 를 붙여 주석으로 만들고 저장한 뒤, 다시 쳐서 Enter 를 눌러 보세요. 화면이 **깜빡**하며 새로고침되고, (보통은) 콘솔에 찍혔던 글자도 사라져요. (오류 메시지는 없어요.) 브라우저가 폼을 "제출"하고 페이지를 다시 연 거예요. `//` 를 지워 원래대로 돌려 두세요.

### 💡 type="submit" 과 type="button"

⏱ 강사 설명 2분

폼 **안**의 `<button>` 은 `type` 을 안 쓰면 제출 버튼이 돼요. 그래서 제출용은 `type="submit"`, 그냥 누르는 버튼은 `type="button"` 으로 **꼭 밝혀** 써요. (Day 12 Button 에 `type="button"` 을 붙였던 이유!)

---

## 3. 할 일 목록 — 배열 state 다루기

> ⏱ [첫날 2~4교시] 강사 설명 총 22분 · 훈련생 실습 총 57분 (합계 79분)

### 개념 이해

⏱ 강사 설명 5분

할 일 하나는 객체 `{ id, text, done }`, 여러 개는 배열이에요. 배열 state를 바꿀 때 규칙이 하나 있어요.

> **state 안의 배열·객체는 직접 고치지 않는다. 새로 만들어 set 함수에 넘긴다.**

| 하고 싶은 것 | ❌ 직접 고치기 | ✅ 새 배열 만들기 |
|---|---|---|
| 추가 | `todos.push(newTodo)` | `setTodos([...todos, newTodo])` |
| 하나 바꾸기 | `todo.done = true` | `setTodos(todos.map(...))` |
| 하나 지우기 | `todos.splice(...)` | `setTodos(todos.filter(...))` |

React는 "**새 값이 들어왔나?**"를 보고 다시 그려요. 원래 배열을 고쳐서 그대로 넘기면 "같은 배열이네" 하고 **안 그릴 수 있어요.** Day 08 Step 9에서 `products.map(...)` 으로 새 배열을 만든 것도 이 습관을 위해서였어요.

### ✍️ 따라 치기 — Step 4. 할 일 배열 state 만들기

⏱ 훈련생 실습 13분

먼저 할 일 하나의 **모양(타입)** 을 정해요. Day 14에서 상품 모양 `Product` 를 `src/types.ts` 에 둔 것처럼, `src` 폴더에 **`types.ts`** 파일을 새로 만들고 칩니다. (JSX가 없는 파일이라 `.ts`)

```ts
export type Todo = {
  id: string;
  text: string;
  done: boolean;
};
```

`src/App.tsx` 맨 위 import 두 줄 **바로 아래에** 한 줄을 추가합니다.

```tsx
import type { Todo } from './types.ts';
```

`const [text, setText] = useState('');` **바로 아래에** 추가합니다.

```tsx
  const [todos, setTodos] = useState<Todo[]>([
    { id: '1', text: 'React 복습하기', done: false },
    { id: '2', text: 'Figma 시안 정리하기', done: true },
  ]);
```

`</form>` **바로 아래에** 목록을 칩니다.

```tsx
      <ul className="todo-list">
        {todos.map((todo) => (
          <li key={todo.id} className={todo.done ? 'todo-item is-done' : 'todo-item'}>
            <span className="todo-text">{todo.text}</span>
          </li>
        ))}
      </ul>
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

흰 상자 두 개: `React 복습하기`, 그리고 회색 취소선이 그어진 `Figma 시안 정리하기` (`done: true` 라서 `is-done` 클래스).

### 한 줄씩 뜯어보기

⏱ 강사 설명 4분

| 코드 | 뜻 |
|---|---|
| `export type Todo = { ... }` | 할 일 하나의 모양에 `Todo` 라는 이름을 붙이고, 다른 파일이 쓰게 **내보내기** |
| `id: string;` | id 는 **글자**. Step 5에서 쓰는 `crypto.randomUUID()` 가 글자를 돌려주니 처음 두 개도 `'1'`, `'2'` 처럼 따옴표로 맞춰요 |
| `useState<Todo[]>([...])` | "이 state 는 `Todo` 들의 배열이에요." 꺾쇠 안에 타입을 알려 주면, 모양이 다른 할 일을 넣는 순간 TS가 알려 줘요 |

> 💡 지금 `npm run build` 를 치면 `'setTodos' is declared but its value is never read.`(TS6133, "만들어 놓고 안 썼어요") 오류가 나요. `setTodos` 는 Step 5에서 쓰니 **정상**이에요. 그 전까지는 `npm run dev` 화면으로 확인해요.

### 💥 일부러 틀려 보기 ③ — 모양이 다른 데이터

⏱ 훈련생 실습 6분

처음 할 일의 `id: '1'` 을 따옴표 없이 `id: 1` 로 바꾸고 저장하세요. 화면은 그대로예요. 새 터미널에서 `npm run build`:

```
src/App.tsx:7:17 - error TS6133: 'setTodos' is declared but its value is never read.

7   const [todos, setTodos] = useState<Todo[]>([
                  ~~~~~~~~

src/App.tsx:8:7 - error TS2322: Type 'number' is not assignable to type 'string'.

8     { id: 1, text: 'React 복습하기', done: false },
        ~~

  src/types.ts:2:3 - The expected type comes from property 'id' which is declared here on type 'Todo'
    2   id: string;
        ~~


Found 2 errors in the same file, starting at: src/App.tsx:7
```

- `TS2322: Type 'number' is not assignable to type 'string'.` → "숫자(number)를 글자(string) 자리에 넣을 수 없어요."
- 아래 들여 쓴 줄 `src/types.ts:2:3 - The expected type comes from property 'id' ...` → "글자여야 한다는 약속은 `types.ts` 2번째 줄, `Todo` 의 `id` 에서 왔어요." 오류가 **어디서 정한 약속** 때문인지까지 알려 줘요.
- 첫 번째 `TS6133` 은 바로 위 💡 에서 본 "아직 안 쓴 `setTodos`" 예요.

`id: '1'` 로 되돌려 두세요. 데이터 모양을 한 곳(`types.ts`)에 적어 두면, 모양이 다른 데이터를 넣는 실수가 바로 잡혀요.

### ✍️ 따라 치기 — Step 5. 할 일 추가하기

⏱ 훈련생 실습 9분

`handleSubmit` 함수 안을 아래로 **바꿉니다.** (`console.log` 줄은 없애요.)

```tsx
  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = text.trim();
    if (trimmed === '') {
      return;
    }
    const newTodo = { id: crypto.randomUUID(), text: trimmed, done: false };
    setTodos([...todos, newTodo]);
    setText('');
  }
```

### 🤔 예상해 보기

⏱ 훈련생 실습 2분

입력창에 빈칸만 `   ` 세 번 치고 Enter 를 누르면 어떻게 될까요? 먼저 적어 보세요.

### 🔍 결과 확인

⏱ 훈련생 실습 2분

`포트폴리오 업데이트` 를 치고 Enter → 목록 맨 아래에 추가되고 입력창이 비워져요. 빈칸만 치고 Enter 하면 **아무 일도 안 일어나요.** (`trim()` 하면 `''` 이라 `return` 으로 멈추니까요.)

### 한 줄씩 뜯어보기

⏱ 강사 설명 6분

| 코드 | 뜻 |
|---|---|
| `text.trim()` | 앞뒤 빈칸 자르기 → `'  안녕 '` 은 `'안녕'` |
| `return;` | 함수를 **여기서 끝내기.** 아래 줄은 실행 안 돼요 |
| `crypto.randomUUID()` | `'3b0c6f2e-...'` 같은 겹치지 않는 **글자** id. key로 써요 |
| `const newTodo = { ... }` | 타입을 안 적어도 TS가 `{ id: string; text: string; done: boolean }` 으로 추론해요. `Todo` 와 모양이 같으니 `[...todos, newTodo]` 를 `setTodos` 에 넣을 수 있어요 |
| `[...todos, newTodo]` | 기존 할 일을 펼쳐 넣고 끝에 새 할 일을 붙인 **새 배열** |

> 💡 아직 id 가 없는 새 값은 `Omit<Todo, 'id'>`(`Todo` 에서 `id` 칸만 뺀 모양)로 적어요. 오늘 실습 과제 `src/types.ts` 의 `EntryInput` 이 이 모양이에요(미리 써 두었으니 읽어 보세요).

> 💡 `crypto.randomUUID()` 는 `http://localhost` 나 `https://` 주소에서 동작해요. `npm run dev` 로 연 주소(`localhost:5173`)에서는 문제없어요.

### ✍️ 따라 치기 — Step 6. 완료 체크와 삭제하기

⏱ 훈련생 실습 18분

1. `handleSubmit` 함수 **아래에** 함수 세 개를 추가합니다. `updateTodo` 는 "이 id 의 할 일에서 **이 칸들만** 바꿔 줘"라는 도구 함수예요.

```tsx
  function updateTodo(id: string, changes: Partial<Todo>) {
    setTodos(todos.map((todo) => (todo.id === id ? { ...todo, ...changes } : todo)));
  }

  function handleToggle(id: string) {
    const target = todos.find((todo) => todo.id === id);
    if (!target) {
      return;
    }
    updateTodo(id, { done: !target.done });
  }

  function handleDelete(id: string) {
    setTodos(todos.filter((todo) => todo.id !== id));
  }
```

> `id: string` — 매개변수 이름 뒤에 `: 타입` 을 적어요(Day 11). `Todo` 의 `id` 가 글자이니 받는 쪽도 글자예요. 안 적으면 Step 3의 `TS7006` 오류가 나요.

2. 목록의 `<li ...>` 안, `<span className="todo-text">...</span>` 한 줄을 아래로 바꿉니다. 먼저 체크박스와 글자를 `<label>` 로 감싸요.

```tsx
            <label className="todo-label">
              <input
                type="checkbox"
                checked={todo.done}
                onChange={() => handleToggle(todo.id)}
              />
              <span className="todo-text">{todo.text}</span>
            </label>
```

**바로 아래에** (`</label>` 다음 줄, `</li>` 위) 삭제 버튼을 칩니다.

```tsx
            <button className="delete-btn" type="button" onClick={() => handleDelete(todo.id)}>
              삭제
            </button>
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

체크박스를 누르면 취소선이 생겼다 사라지고, `삭제` 를 누르면 그 줄만 없어져요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 7분

| 코드 | 뜻 |
|---|---|
| `changes: Partial<Todo>` | `Partial<Todo>` = `Todo` 의 모든 칸을 **있어도 되고 없어도 되게(`?`)** 바꾼 모양. 그래서 `{ done: true }` 처럼 바꿀 칸만 넘길 수 있어요. 실무에서 "수정"에 아주 자주 써요 |
| `todo.id === id ? { ...todo, ...changes } : todo` | 그 할 일이면 원래 칸을 펼친 뒤 `changes` 의 칸으로 **덮어쓴 새 객체**, 아니면 그대로 (Day 08 Step 9의 좋아요와 같은 모양) |
| `todos.find((todo) => todo.id === id)` | 조건에 맞는 **첫 항목 하나**. 못 찾으면 `undefined` 라서 TS는 `target` 을 "`Todo` 또는 `undefined`"로 봐요 |
| `if (!target) { return; }` | 없으면 여기서 끝. 이 줄 **아래에서는** TS가 `target` 을 확실한 `Todo` 로 알아요(**좁히기**). 이 줄을 빼면 `target.done` 에서 `'target' is possibly 'undefined'.`(TS18048) 오류 |
| `updateTodo(id, { done: !target.done })` | `done` 칸만 뒤집어 달라고 부탁해요 |
| `todos.filter((todo) => todo.id !== id)` | 누른 할 일만 **빼고** 남긴 새 배열 |
| `checked={todo.done}` | 체크박스는 `value` 대신 `checked` 로 제어해요 |
| `onClick={() => handleDelete(todo.id)}` | 인자를 넘겨야 해서 화살표 함수로 감싸요. `onClick={handleDelete(todo.id)}` 는 Day 13의 무한 반복 실수! |

### 🔧 바꿔보기

⏱ 훈련생 실습 3분

- Step 4의 처음 할 일 배열에 `{ id: '3', text: '물 마시기', done: false },` 를 추가해 보세요. (id 는 겹치지 않게 `'3'`. 따옴표를 잊으면 Step 4의 TS2322 오류!)
- `.todo-item.is-done .todo-text` 의 취소선이 싫다면 `src/index.css` 에서 `text-decoration: line-through;` 를 지워 보세요.

---

## 4. state 끌어올리기 — 컴포넌트로 나눠도 데이터는 하나

> ⏱ [첫날 4교시~둘째 날 1교시] 강사 설명 총 14분 · 훈련생 실습 총 64분 (합계 78분)

### 개념 이해

⏱ 강사 설명 5분

App.tsx 가 길어졌으니 Day 12처럼 **폼**(TodoForm)과 **할 일 한 줄**(TodoItem)을 컴포넌트로 나눠요. 그런데 `todos` 는 어디에 둬야 할까요?

- TodoForm 은 todos 에 **추가**해야 하고
- TodoItem 은 todos 의 항목을 **체크·삭제**해야 하고
- App 은 (Step 8에서) 남은 개수를 **세야** 해요

셋 다 같은 `todos` 가 필요해요. 그래서 **셋의 공통 부모인 App** 이 `todos` 를 갖고, 자식에게는 **데이터와 함수를 props로** 내려 줘요. 이걸 **state 끌어올리기**라고 해요.

```
                    App  ← todos (state), handleAdd, handleToggle, handleDelete
                 /       \
   onAdd={handleAdd}    todo={todo} onToggle={handleToggle} onDelete={handleDelete}
            ↓                         ↓
       TodoForm                    TodoItem (× 할 일 개수)
   (입력 글자 text 는 여기)        (state 없음)
     "이거 추가해 줘" → onAdd('...')   "이거 체크해 줘" → onToggle(id)
```

| 원칙 (react.dev "Sharing State Between Components") | 오늘 적용 |
|---|---|
| 여러 컴포넌트가 함께 쓰는 state는 **가장 가까운 공통 부모**로 | `todos` → App |
| state마다 **주인 컴포넌트를 하나** 정한다 (single source of truth) | `todos` 의 주인은 App 하나 |
| 자식은 props로 받고, 바꾸고 싶으면 부모가 준 **함수를 부른다** | `onAdd`, `onToggle`, `onDelete` |
| 한 곳에서만 쓰는 state는 그 컴포넌트에 둬도 된다 | 입력 중 글자 `text` → TodoForm |

Figma로 비유하면, 여러 인스턴스가 함께 보는 값은 **라이브러리 변수**로 한 곳에 두는 것과 같아요.

### ✍️ 따라 치기 — Step 7. 컴포넌트로 나누고 state 끌어올리기

⏱ 훈련생 실습 43분

**① `src/components/TodoForm.tsx`** 를 새로 만들고 칩니다. 먼저 import 와 **props 타입**(Day 12):

```tsx
import { useState } from 'react';
import type { ChangeEvent, SubmitEvent } from 'react';

type TodoFormProps = {
  onAdd: (text: string) => void;
};
```

**바로 아래에** 컴포넌트 위쪽(state 와 입력 함수). 이번엔 입력창의 `onChange` 도 **함수로 빼서** 만들어 봐요.

```tsx
function TodoForm({ onAdd }: TodoFormProps) {
  const [text, setText] = useState('');

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    setText(event.target.value);
  }
```

**바로 아래에** 제출 함수. App.tsx 의 `handleSubmit` 과 거의 같고, `setTodos` 대신 `onAdd(trimmed)` 를 불러요.

```tsx
  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = text.trim();
    if (trimmed === '') {
      return;
    }
    onAdd(trimmed);
    setText('');
  }
```

**바로 아래에** return 과 export. App.tsx 에 있던 `<form>...</form>` 을 **잘라내 붙여 넣고**(Ctrl + X → Ctrl + V) 들여쓰기를 맞춘 뒤, `onChange={...}` 한 줄만 `onChange={handleChange}` 로 바꿔요.

```tsx
  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        className="todo-input"
        type="text"
        placeholder="할 일을 입력하세요"
        value={text}
        onChange={handleChange}
      />
      <button className="btn" type="submit">
        추가
      </button>
    </form>
  );
}

export default TodoForm;
```

**② `src/components/TodoItem.tsx`** 를 새로 만들고 칩니다. 먼저 `Todo` 타입을 가져오고 props 타입을 적어요. (`components` 폴더 안이라 `types.ts` 는 한 칸 위 `../`)

```tsx
import type { Todo } from '../types.ts';

type TodoItemProps = {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
};
```

**바로 아래에** App.tsx 의 `<li>...</li>` 를 옮겨 오는데, `handleToggle` → `onToggle`, `handleDelete` → `onDelete` 로 **이름이 바뀌어요.**

```tsx
function TodoItem({ todo, onToggle, onDelete }: TodoItemProps) {
  return (
    <li className={todo.done ? 'todo-item is-done' : 'todo-item'}>
      <label className="todo-label">
        <input type="checkbox" checked={todo.done} onChange={() => onToggle(todo.id)} />
        <span className="todo-text">{todo.text}</span>
      </label>
```

**바로 아래에**:

```tsx
      <button className="delete-btn" type="button" onClick={() => onDelete(todo.id)}>
        삭제
      </button>
    </li>
  );
}

export default TodoItem;
```

**③ `src/App.tsx`** 를 고칩니다.
- 맨 위 `import type { SubmitEvent } from 'react';` 줄을 **지웁니다.** (제출 함수가 TodoForm 으로 옮겨 가서 App 에서는 안 써요. 남겨 두면 `npm run build` 에서 TS6196 "가져와 놓고 안 썼어요" 오류)
- `import type { Todo } ...` **아래에** 두 줄 추가:

```tsx
import TodoForm from './components/TodoForm.tsx';
import TodoItem from './components/TodoItem.tsx';
```

- `const [text, setText] = useState('');` 줄을 **지웁니다.** (이제 TodoForm 안에 있어요)
- `handleSubmit` 함수를 **지우고**, 그 자리에 `handleAdd` 를 만듭니다. 글자 검사와 비우기는 TodoForm 이 하니까 여기선 추가만 해요.

```tsx
  function handleAdd(text: string) {
    const newTodo = { id: crypto.randomUUID(), text, done: false };
    setTodos([...todos, newTodo]);
  }
```

- return 안의 `<form>...</form>` 자리에 한 줄, `<ul>` 안의 `todos.map(...)` 을 아래로 바꿉니다.

```tsx
      <TodoForm onAdd={handleAdd} />
      <ul className="todo-list">
        {todos.map((todo) => (
          <TodoItem key={todo.id} todo={todo} onToggle={handleToggle} onDelete={handleDelete} />
        ))}
      </ul>
```

### 🔍 결과 확인

⏱ 훈련생 실습 2분

화면과 동작은 Step 6과 **완전히 똑같아요.** 추가·체크·삭제가 모두 되면 성공. 코드만 세 파일로 정리됐어요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 7분

| 코드 | 뜻 |
|---|---|
| `<TodoForm onAdd={handleAdd} />` | App 의 함수를 `onAdd` 라는 이름으로 **내려 주기** |
| `onAdd(trimmed)` (TodoForm 안) | 받은 함수를 부르면 → 실제로는 App 의 `handleAdd` 가 실행돼요 |
| `{ id: ..., text, done: false }` | `text: text` 를 줄여 쓴 모양. 이름이 같으면 한 번만 써도 돼요 |
| `on` + 무엇 (props 이름) / `handle` + 무엇 (함수 이름) | React에서 흔히 쓰는 이름 짓기 약속 |
| `onAdd: (text: string) => void` | "`onAdd` 는 **글자 하나를 받고 아무것도 돌려주지 않는 함수**예요." App 의 `handleAdd(text: string)` 가 딱 이 모양이라 넘길 수 있어요 |
| `onToggle: (id: string) => void` | id(글자)를 받는 함수. `handleToggle(id: string)` 과 모양이 같아요 |
| `todo: Todo` | 할 일 하나. `types.ts` 의 `Todo` 를 그대로 써서, App 과 TodoItem 이 **같은 모양**을 약속해요 |
| `ChangeEvent<HTMLInputElement>` | 입력창 값이 바뀔 때의 이벤트. 함수로 뺐으니 직접 적어요. Step 1처럼 JSX 안에 바로 쓸 때는 TS가 추론해 줬죠 |

### 💥 일부러 틀려 보기 ④ — 빠뜨린 props

⏱ 훈련생 실습 6분

App.tsx 의 `<TodoForm onAdd={handleAdd} />` 를 `<TodoForm />` 로 바꾸고 저장한 뒤 `npm run build`:

```
src/App.tsx:12:12 - error TS6133: 'handleAdd' is declared but its value is never read.

12   function handleAdd(text: string) {
              ~~~~~~~~~

src/App.tsx:36:8 - error TS2741: Property 'onAdd' is missing in type '{}' but required in type 'TodoFormProps'.

36       <TodoForm />
          ~~~~~~~~

  src/components/TodoForm.tsx:5:3 - 'onAdd' is declared here.
    5   onAdd: (text: string) => void;
        ~~~~~


Found 2 errors in the same file, starting at: src/App.tsx:12
```

- `TS2741: Property 'onAdd' is missing ... but required in type 'TodoFormProps'` → "`TodoFormProps` 에 꼭 있어야 하는 `onAdd` 가 빠졌어요." 아래 줄이 `TodoForm.tsx` 5번째 줄의 약속을 가리켜요.
- JavaScript였다면 화면을 띄우고 `추가` 를 **눌러 봐야** `onAdd is not a function` 오류를 만났을 거예요. TypeScript는 **누르기 전에**, 빌드할 때 알려 줘요. `onAdd={handleAdd}` 를 다시 써 두세요.

### ✍️ 따라 치기 — Step 8. 남은 할 일 개수 보여 주기

⏱ 훈련생 실습 6분

`src/App.tsx` 의 `const [todos, setTodos] = useState([...]);` **바로 아래에** 계산 한 줄을 추가합니다.

```tsx
  const remainingCount = todos.filter((todo) => !todo.done).length;
```

return 안의 `<h1>할 일 목록</h1>` **바로 아래에** 요약 문장을 추가합니다.

```tsx
      <p className="summary">
        남은 할 일 {remainingCount}개 / 전체 {todos.length}개
      </p>
```

`</ul>` **바로 아래에** 빈 목록 안내를 추가합니다. (Day 14의 `&&`)

```tsx
      {todos.length === 0 && <p className="empty">할 일이 없어요. 하나 추가해 볼까요?</p>}
```

### 🤔 예상해 보기

⏱ 훈련생 실습 2분

처음 화면에서 `React 복습하기` 를 체크하면 요약 문장은 어떻게 바뀔까요?

### 🔍 결과 확인

⏱ 훈련생 실습 2분

처음 `남은 할 일 1개 / 전체 2개` → `React 복습하기` 체크 → `남은 할 일 0개 / 전체 2개`. 다 삭제하면 `할 일이 없어요. 하나 추가해 볼까요?`

### 💡 왜 끌어올려야 했을까?

⏱ 강사 설명 2분

만약 `todos` 를 TodoForm 안에 뒀다면, App 은 개수를 셀 수 없고 TodoItem 은 체크할 수 없었을 거예요. **데이터는 그 데이터를 쓰는 컴포넌트들의 공통 부모에.** 이게 오늘의 핵심이에요. Day 16에서는 상품 목록(`products`)과 좋아요를 이 방식으로 다뤄요.

### 🔧 바꿔보기

⏱ 훈련생 실습 3분

- Step 8의 요약 문장을 `완료 {todos.length - remainingCount}개 / 남은 할 일 {remainingCount}개` 로 바꿔 보세요. 완료 개수도 **계산**으로 바로 나와요. state를 하나도 안 늘렸죠?
- Step 8의 빈 목록 문구 `{todos.length === 0 && ...}` 를 `{remainingCount === 0 && <p className="empty">오늘 할 일 끝! 🎉</p>}` 로 바꿔 보세요. 언제 보일까요? (→ 남은 할 일이 0개일 때. 처음 화면에서 `React 복습하기` 를 체크하면 바로 보여요) 확인했으면 원래대로 돌려 두세요.

---

## 5. 층이 깊어지면 children으로 넘겨 층 줄이기

> ⏱ [둘째 날 1~2교시] 강사 설명 총 10분 · 훈련생 실습 총 44분 (합계 54분)

### 개념 이해

⏱ 강사 설명 3분

목록을 흰 카드(패널)로 감싸고 제목 `오늘 할 일` 을 붙이려고 해요. 카드 컴포넌트 `TodoPanel` 을 만들면, 처음엔 이렇게 쓰기 쉬워요.

```
App (todos, handleToggle, handleDelete 를 가짐)
 └─ TodoPanel      ← todos·onToggle·onDelete 를 받지만 자기는 안 씀. 아래로 "전달만"
     └─ TodoItem   ← 여기서 진짜로 씀
```

이렇게 중간 층이 **자기는 안 쓰는 props 를 받아 전달만** 하는 걸 **층층이 넘기기**(prop drilling)라고 해요. 층이 하나면 괜찮지만, 둘·셋으로 깊어지면 props 하나를 더할 때마다 모든 층의 타입과 코드를 고쳐야 해요.

해결법 중 가장 먼저 해 볼 것은 **children** 이에요(Day 12의 Card 처럼). 카드는 "껍데기"만 맡고, 안에 무엇을 넣을지는 데이터를 가진 App 이 직접 정해요. Figma에서 프레임(카드)은 그대로 두고 안에 넣는 레이어만 바꾸는 것과 같아요.

### ✍️ 따라 치기 — Step 9. 층이 깊어지면 children으로 넘겨 층 줄이기

⏱ 훈련생 실습 32분

**① 먼저 "전달만 하는" 모양으로 만들어 보기** — `src/components/TodoPanel.tsx` 를 새로 만들고 칩니다. (②에서 바꿀 거예요)

```tsx
import type { Todo } from '../types.ts';
import TodoItem from './TodoItem.tsx';

type TodoPanelProps = {
  title: string;
  todos: Todo[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
};
```

이어서 **바로 아래에** 칩니다.

```tsx
function TodoPanel({ title, todos, onToggle, onDelete }: TodoPanelProps) {
  return (
    <section className="panel">
      <h2 className="panel-title">{title}</h2>
      <ul className="todo-list">
        {todos.map((todo) => (
          <TodoItem key={todo.id} todo={todo} onToggle={onToggle} onDelete={onDelete} />
        ))}
      </ul>
    </section>
  );
}

export default TodoPanel;
```

`src/App.tsx` 맨 위 import 에서 `import TodoItem from './components/TodoItem.tsx';` 줄을 **지우고** 그 자리에 아래를 씁니다. (이제 TodoItem 은 TodoPanel 이 써요. 남겨 두면 안 쓰는 import 라 `npm run build` 가 TS6133 오류를 내요.)

```tsx
import TodoPanel from './components/TodoPanel.tsx';
```

return 안의 `<ul>` 부터 `</ul>` 까지의 묶음을 **통째로 지우고** 그 자리에 한 줄을 씁니다.

```tsx
      <TodoPanel title="오늘 할 일" todos={todos} onToggle={handleToggle} onDelete={handleDelete} />
```

저장하면 목록이 흰 카드 안에 `오늘 할 일` 제목과 함께 보여요. (`.panel` 스타일은 처음에 복사한 `index.css` 맨 아래에 들어 있어요.) 동작은 똑같지만, `TodoPanel` 의 타입을 보세요. `todos`·`onToggle`·`onDelete` 세 칸은 **TodoPanel 자신은 안 쓰고 전달만** 해요.

**② children 으로 바꿔 층 줄이기** — `src/components/TodoPanel.tsx` 의 내용을 **전부 지우고** 다시 칩니다.

```tsx
import type { ReactNode } from 'react';

type TodoPanelProps = {
  title: string;
  children: ReactNode;
};
```

이어서 **바로 아래에** 칩니다.

```tsx
function TodoPanel({ title, children }: TodoPanelProps) {
  return (
    <section className="panel">
      <h2 className="panel-title">{title}</h2>
      {children}
    </section>
  );
}

export default TodoPanel;
```

`src/App.tsx` 에서는 지웠던 `import TodoItem from './components/TodoItem.tsx';` 를 `import TodoPanel ...` 줄 **바로 위에** 다시 씁니다. (목록을 다시 App 이 직접 그려요)

```tsx
import TodoItem from './components/TodoItem.tsx';
import TodoPanel from './components/TodoPanel.tsx';
```

마지막으로 ①에서 쓴 `<TodoPanel ... />` 한 줄과 그 아래 빈 목록 줄(`{todos.length === 0 && ...}`)을 지우고, 그 자리에 칩니다.

```tsx
      <TodoPanel title="오늘 할 일">
        <ul className="todo-list">
          {todos.map((todo) => (
            <TodoItem key={todo.id} todo={todo} onToggle={handleToggle} onDelete={handleDelete} />
          ))}
        </ul>
        {todos.length === 0 && <p className="empty">할 일이 없어요. 하나 추가해 볼까요?</p>}
      </TodoPanel>
```

### 🤔 예상해 보기

⏱ 훈련생 실습 2분

②로 바꾼 뒤, 화면은 ①과 달라질까요? 할 일을 추가·체크·삭제하면 어떻게 될까요?

### 🔍 결과 확인

⏱ 훈련생 실습 2분

화면과 동작은 ①과 **똑같아요.** 흰 카드 안에 `오늘 할 일` 제목, 그 아래 목록이 보이고, 추가·체크·삭제가 그대로 돼요. (빈 목록 안내도 이제 카드 안에 보여요.) 달라진 건 **코드의 길**이에요. `handleToggle` 이 TodoPanel 을 거치지 않고 App → TodoItem 으로 **바로** 가요.

### 한 줄씩 뜯어보기

⏱ 강사 설명 5분

| 코드 | 뜻 |
|---|---|
| `children: ReactNode` | "태그 사이에 넣은 내용은 무엇이든(글자·태그·컴포넌트) 받아요" (Day 12의 `ReactNode`) |
| `import type { ReactNode } from 'react';` | 타입만 가져오기 (Day 12) |
| `{children}` | 부모가 `<TodoPanel>` 과 `</TodoPanel>` 사이에 넣은 내용이 이 자리에 그려져요 |
| `<TodoPanel title="오늘 할 일"> ... </TodoPanel>` | 껍데기에는 제목만 주고, 안에 넣을 목록은 App 이 직접 만들어 넣어요 |
| ①의 `todos: Todo[]; onToggle: ...; onDelete: ...` → ②에서 사라짐 | 전달만 하던 세 칸이 없어져서, TodoItem 에 props 를 하나 더해도 TodoPanel 은 안 고쳐도 돼요 |

### 💥 일부러 틀려 보기 — 필수 props 빠뜨리기

⏱ 훈련생 실습 5분

`<TodoPanel title="오늘 할 일">` 에서 `title="오늘 할 일"` 을 지워 `<TodoPanel>` 으로 만들고 `npm run build` 를 쳐 보세요.

```
src/App.tsx:43:8 - error TS2741: Property 'title' is missing in type '{ children: (false | Element)[]; }' but required in type 'TodoPanelProps'.

43       <TodoPanel>
          ~~~~~~~~~

  src/components/TodoPanel.tsx:4:3 - 'title' is declared here.
    4   title: string;
        ~~~~~


Found 1 error in src/App.tsx:43
```
- `Property 'title' is missing` → "필수 칸 `title` 이 빠졌어요". 아래 줄은 그 칸이 **어디에 적혀 있는지**(TodoPanel.tsx 4번째 줄)까지 알려 줘요.
- `{ children: (false | Element)[]; }` → 우리가 태그 사이에 넣은 `<ul>` 과 `{todos.length === 0 && ...}` 를 TS가 **`children` 으로 알아봤다**는 뜻이에요. (`false` 는 `&&` 왼쪽이 거짓일 때의 값)
- 줄 번호(43)는 여러분 파일의 줄 수에 따라 조금 다를 수 있어요. `title="오늘 할 일"` 을 다시 써 두세요.

### 💡 왜 이렇게 쓸까?

⏱ 강사 설명 2분

**데이터는 쓰는 곳 가까이, 껍데기는 내용을 몰라도 되게.** 카드·모달·페이지 틀처럼 "모양만 맡는" 컴포넌트는 `children` 으로 만들면 어디서든 다시 쓸 수 있어요. react.dev 도 여러 층에 값을 넘겨야 할 때 **먼저 props, 그다음 children 으로 층 줄이기**를 해 보라고 안내해요. 그래도 여러 **페이지**가 같은 값(예: 헤더의 장바구니 개수)을 써야 할 때는 Day 17에서 **Context** 를 배워요.

### 🔧 바꿔보기

⏱ 훈련생 실습 3분

- App 에서 `<TodoPanel title="오늘 할 일">` 의 제목을 `title={`오늘 할 일 (${remainingCount})`}` 로 바꿔 보세요. 제목에 남은 개수가 붙죠? TodoPanel 은 하나도 안 고쳤어요.
- `</TodoPanel>` 바로 위에 `<p className="summary">끝낸 일은 체크하세요</p>` 를 넣어 보세요. 카드 안에 들어가요. 껍데기는 그대로, 안에 넣는 것만 바꾼 거예요. 확인했으면 지워 두세요.

---

## 실습 과제

> ⏱ [둘째 날 2~4교시] 훈련생 실습 82분

### 기본 과제 — 방명록

⏱ 훈련생 실습 52분

> 🔴 **AI 없이** 해요 · 막히면 🟡 "정답 말고 **힌트만** 줘"

강의 자료 `exercises/` 폴더를 VS Code로 열고, 터미널에서 `npm install` → `npm run dev`.
`src/components/GuestForm.tsx` 와 `src/App.tsx` 의 **TODO** 를 번호 순서대로 채우세요. (CSS와 데이터 모양 `src/types.ts` 는 준비돼 있어요.)
`<textarea>` 도 `<input>` 과 똑같이 `value` + `onChange` 로 제어해요. 함수로 뺄 때 타입은 `ChangeEvent<HTMLTextAreaElement>` 예요.
`src/types.ts` 를 먼저 열어 `Entry`(글 하나)와 `EntryInput`(폼이 보내는 값, 아직 id 없음) 두 모양을 읽어 보세요. `EntryInput = Omit<Entry, 'id'>` 는 "`Entry` 에서 `id` 칸만 **뺀** 모양"(`{ name: string; message: string }`)이에요. 아직 id 가 없는 "새로 만들 값"에 실무에서 자주 써요.

> 💡 TODO 를 채우기 전에도 `npm run build` 가 통과하도록 `console.log(...)` **확인용 줄** 두 개를 넣어 뒀어요(쓰지 않는 변수가 있으면 TS6133 오류가 나서요). 주석 안내대로 TODO 3, TODO 5 를 하면서 지우세요.

할 일 요약:
1. `GuestForm.tsx`: `useState` import + `name`, `message` state 두 개 만들기
2. `GuestForm.tsx`: 이름 입력창(화살표 함수 바로)과 메시지 textarea(`handleMessageChange(event: ChangeEvent<HTMLTextAreaElement>)` 함수로)를 제어 컴포넌트로 (`value` + `onChange`)
3. `GuestForm.tsx`: 제출 시 새로고침 막기 → 빈칸이면 멈추기 → `onAdd({ name, message })` → 입력창 비우기
4. `App.tsx`: `useState`·`Entry` import + `useState<Entry[]>` 로 `entries` state 만들기 (처음 글 1개)
5. `App.tsx`: `handleAdd` 에서 id 를 붙여 새 배열로 추가
6. `App.tsx`: 글 개수 보여 주기 + `entries.map` 으로 목록 그리기 + 삭제 버튼(`handleDelete(id: string)` + `filter`)

다 채웠으면 `npm run build` 로 타입 오류가 없는지(`✓ built in ...`)까지 확인하세요.

### 도전 과제 — 방명록 업그레이드

⏱ 훈련생 실습 15분

> 🟢 **AI 써도 돼요** — 대신 쓴 코드를 **한 줄씩 설명할 수 있어야** 해요

`exercises/challenge.md` 를 읽고 직접 설계해 보세요. (힌트만 있어요!)
- 남은 글자 수, 100자 넘으면 제출 버튼 비활성화 (`disabled`)
- 글마다 공감 버튼 + 맨 위에 공감 합계 → **state 끌어올리기** 연습 (데이터에 `likes` 를 더하면 `Entry` 타입에도 더하기)

정답은 `solutions/` 폴더에 있어요(`npm install` → `npm run dev`). **먼저 스스로 끝까지 해 본 다음** 비교하세요.

### 🤖 AI 실무 — 폼 검증 리뷰 — /code-review

⏱ 훈련생 실습 15분

> 🟢 **AI 써요** — 이 회차의 🔴 과제(따라 치기·기본 과제)를 **AI 없이** 끝낸 뒤에 해요. 일하는 순서는 [AI 실무 7단계](../../docs/AI-실무-설계.md#ai-실무-7단계) 그대로예요. [로드맵](../../docs/AI-실무-설계.md#2-여섯-단계-로드맵)에서는 **4단계 · 에이전트 코딩(Claude Code)** 이에요.

> 💡 **`/code-review` 란?** 지금 브랜치에서 바뀐 코드를 **버그 중심으로 리뷰**하는 내장 명령이에요(`/review` 와 같은 뜻). CLAUDE.md 규칙도 따라요. AI 리뷰는 **보조**예요 — 틀린 지적도 있으니 하나씩 판단해요.

| 도구 | AI 역할 | 오늘 익히는 실무 기술 |
|---|---|---|
| Claude Code (VS Code 터미널에서 `claude`) | 리뷰어 | **코드 리뷰 명령**(/code-review)으로 변경 점검 |

1. **맥락 주기**: 오늘 폼 작업을 **커밋하기 전에** 실행해요. 커밋하지 않은 변경도 리뷰해요.
2. **요청(사양)**: 아래를 그대로 입력해요.

```text
/code-review
```

3. **검증**: 결과가 올 때까지 기다려요(조금 걸려요). 지적마다 맞는지 **직접 판단**해 고칠 것만 고쳐요. 리뷰가 틀린 지적도 기록해요(AI 리뷰도 틀려요).
4. **기록**: AI 사용 기록 3칸(맡긴 것 / 내가 고친 것 / 한 줄씩 설명할 수 있나?)을 채워요.

---

## 자주 나는 오류

> ⏱ [둘째 날 4교시] 강사 설명 8분

| 증상 (실제 메시지) | 원인 | 해결 |
|---|---|---|
| 입력창에 글자가 안 쳐짐 + 콘솔: ``You provided a `value` prop to a form field without an `onChange` handler. ...`` | `value` 만 있고 `onChange` 가 없음 | `onChange={(event) => setText(event.target.value)}` |
| 추가를 누르면 화면이 깜빡이고 내용이 사라짐 (오류 없음) | `event.preventDefault()` 를 빠뜨림 | 제출 함수 첫 줄에 `event.preventDefault();` |
| 일반 버튼을 눌렀는데 폼이 제출됨 | 폼 안 버튼에 `type` 을 안 씀 (기본값이 submit) | `type="button"` 명시 |
| 추가했는데 목록이 안 바뀜, 오류 없음 | `todos.push(...)` 로 원래 배열을 고침 | `setTodos([...todos, newTodo])` |
| 화면은 그대로이고 `추가` 를 눌러도 아무 반응이 없음(입력창도 안 비워짐) + 콘솔: `Uncaught TypeError: onAdd is not a function`. `npm run build` 에서는 `error TS2741: Property 'onAdd' is missing in type '{}' but required in type 'TodoFormProps'.` | 부모에서 `<TodoForm />` 에 `onAdd` 를 안 넘김, 또는 이름 오타 | `<TodoForm onAdd={handleAdd} />` — 넘기는 이름과 받는 이름을 똑같이 |
| `npm run build`: `error TS7006: Parameter 'event' implicitly has an 'any' type.` | JSX 밖으로 뺀 이벤트 함수에 타입을 안 적음 (`id` 같은 다른 매개변수도 같은 오류) | `event: SubmitEvent<HTMLFormElement>` / `event: ChangeEvent<HTMLInputElement>` / `id: string` |
| `npm run build`: `error TS2315: Type 'SubmitEvent' is not generic.` | `import type { SubmitEvent } from 'react';` 를 빠뜨려서, 브라우저에 원래 있는 다른 `SubmitEvent`(꺾쇠를 못 받는 타입)를 가리킴 | 파일 맨 위에 `import type { SubmitEvent } from 'react';` |
| `npm run build`: `error TS2322: Type 'number' is not assignable to type 'string'.` (아래에 `The expected type comes from property 'id' ...`) | `Todo` 의 `id` 는 글자인데 `id: 1` 처럼 숫자를 넣음 | `id: '1'` — 데이터를 타입 모양에 맞추기 |
| `npm run build`: `error TS6133: 'setTodos' is declared but its value is never read.` / `error TS6196: '...' is declared but never used.` | 만들거나 가져와 놓고 아직 안 쓴 변수·타입 | 쓸 차례(다음 Step)라면 그대로 두고, 필요 없으면 그 줄을 지우기 |
| 화면이 하얗고 콘솔: `Uncaught Error: Too many re-renders. ...` | `onClick={handleDelete(todo.id)}` 처럼 바로 실행 | `onClick={() => handleDelete(todo.id)}` |
| 콘솔: `Each child in a list should have a unique "key" prop.` | `<TodoItem>` 에 key 를 안 붙임 | `<TodoItem key={todo.id} ... />` |

## 오늘의 체크리스트

> ⏱ [둘째 날 4교시] 훈련생 실습 5분

- [ ] `value` + `onChange` 로 제어 컴포넌트를 만들 수 있다
- [ ] `<form onSubmit>` 에서 `event.preventDefault()` 를 쓸 수 있다
- [ ] 배열 state를 추가(`[...]`)·수정(`map`)·삭제(`filter`)로 새 배열을 만들어 바꿀 수 있다
- [ ] 여러 컴포넌트가 쓰는 state를 공통 부모로 끌어올리고, 함수를 props로 내려 줄 수 있다
- [ ] JSX 밖으로 뺀 이벤트 함수에 `SubmitEvent<HTMLFormElement>`·`ChangeEvent<HTMLInputElement>` 를 적을 수 있다
- [ ] `type Todo` 와 `useState<Todo[]>`, 함수 props 타입 `(text: string) => void` 를 쓸 수 있다
- [ ] 전달만 하는 중간 컴포넌트를 `children: ReactNode` 를 받는 껍데기로 바꿔 층을 줄일 수 있다
- [ ] `npm run build` 로 타입 오류가 없는지 확인할 수 있다

---

## 오늘 작업 커밋하기

> ⏱ [둘째 날 4교시] 훈련생 실습 5분

React 단원에서는 **프로젝트 폴더 하나 = Git 저장소 하나**예요. 오늘 만든 `day15-todo` 폴더를 저장소로 만들어 GitHub에 올립니다. (`react-basic` 폴더는 프로젝트를 모아 두는 상자일 뿐이라 **여기서는 `git init` 을 하지 않아요.**)

먼저 `day15-todo/.gitignore` 파일을 열어 보세요. Vite가 만들어 준 이 파일에 이미 `node_modules` 와 `dist` 줄이 들어 있어요. 그래서 크고 무거운 `node_modules` 폴더는 **Git에 올라가지 않아요.** (다른 컴퓨터에서는 `npm install` 로 다시 받으면 되니까요.)

> 커밋 메시지는 Day 11에서 정한 약속대로 `feat:`(기능 추가), `fix:`(고침), `style:`(모양), `docs:`(문서) 이름표로 시작해요.

**1. 저장소 만들고 첫 커밋** — 개발 서버 터미널은 그대로 두고 **새 터미널**(`+`)을 엽니다. 새 터미널은 VS Code로 연 폴더인 `react-basic` 에서 열려요. **먼저 프로젝트 폴더로 들어갑니다.**

```bash
cd day15-todo
git init
git add .
git commit -m "feat: 제어 컴포넌트와 state 끌어올리기로 할 일 목록"
```

> 커밋 전에 `npm run build` 가 오류 없이 끝나는지 한 번 확인하는 습관을 들이세요. (빌드 결과 `dist` 폴더는 `.gitignore` 에 들어 있어 올라가지 않아요.)

- 줄 앞에 `day15-todo` 가 보이는 상태에서 `git init` 을 쳐야 해요. 실수로 `react-basic` 에서 `git init` 했다면 Day 09 "자주 나는 오류" 표에서 **엉뚱한 폴더에서 `git init` 했을 때**(그 폴더의 숨긴 `.git` 폴더 하나만 지우기) 해결법을 강사와 함께 따라 하세요.
- `git add .` 할 때 `warning: in the working copy of '...', LF will be replaced by CRLF` 같은 경고가 여러 줄 나올 수 있어요. Windows의 줄바꿈 방식 안내일 뿐이라 **무시해도 괜찮아요.**

**2. GitHub에 빈 저장소 만들기** — Day 10에서 한 것처럼 GitHub에서 **New repository** → 이름 `day15-todo` → **Add a README file(README 추가) 옵션은 끈 채로** → **Create repository**.

**3. 연결하고 올리기** (`내아이디` 는 여러분 GitHub 아이디로)

```bash
git remote add origin https://github.com/내아이디/day15-todo.git
git branch -M main
git push -u origin main
```

- `git branch -M main` 은 "지금 브랜치 이름을 **main 으로 확실히 맞추기**"예요. 이미 main 이면 아무 일도 안 해요. (GitHub 안내 화면에도 나오는 줄이에요.)

GitHub 저장소 페이지를 새로고침해서 `src`, `package.json` 등이 보이고 **`node_modules` 는 없으면** 성공!

> 오늘 이 프로젝트를 더 고쳤다면 `git add .` → `git commit -m "fix: 고친 내용"` → `git push` 세 줄이면 돼요.

## 다음 시간 예고

> ⏱ [둘째 날 4교시] 강사 설명 3분

다음 시간에는 Day 11~15를 **복습**해요(React 복습 ①). 결과를 맞혀 보는 문제를 풀고, 작은 앱을 처음부터 만들며 props·state·폼을 손에 붙여요.
그다음은 React 기초의 마지막 회차예요. 지금까지는 데이터를 코드 안에 직접 썼는데, 그 회차에서는 `useEffect` 와 `fetch` 로 `products.json` 을 **불러오고**, 로딩·오류 상태를 다루며, **Day 08 상품 카드 목록 앱을 React로 다시 만들어** 두 코드를 나란히 비교합니다.
