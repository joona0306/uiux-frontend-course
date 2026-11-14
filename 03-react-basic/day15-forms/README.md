# Day 15. 폼 다루기 — 제어 컴포넌트와 state 끌어올리기

> 📅 과정 53일차 · [109일 목차](../../README.md)

> 입력창에 글자를 치면, 그 글자는 어디에 있을까요? Day 06에서는 필요할 때 `input.value` 를 **꺼내 읽었어요.**
> React에서는 입력창의 글자를 **처음부터 state에 담아 두고**, 화면은 state를 보여 주기만 해요. 이걸 **제어 컴포넌트**라고 불러요.
> 오늘은 입력·제출·추가·체크·삭제가 되는 **할 일 목록 앱**을 만들고, 여러 컴포넌트가 같은 데이터를 쓰는 법(**state 끌어올리기**)을 배웁니다.

> ✍️ **오늘의 약속**: 코드는 복사하지 말고 **직접 쳐 보세요.** 오타가 나고 그걸 고치는 과정이 공부입니다.
> 막히면 `examples/` 폴더의 완성본과 **한 줄씩** 비교해 보세요. (`examples/step5-add-todo/` 처럼 Step 번호별 폴더에 그 단계의 `src` 파일이 들어 있어요.)
> 💾 코드를 여러 조각으로 나눠 칠 때, 조각을 다 치기 전에 저장하면 오류 창이 뜰 수 있어요. 마지막 조각까지 치고 저장하면 사라져요.

## 오늘의 목표
- [ ] `value` + `onChange` 로 입력창을 state와 연결(제어 컴포넌트)할 수 있다.
- [ ] `onSubmit` 과 `event.preventDefault()` 로 폼 제출을 처리하고, 배열 state에 항목을 추가·수정·삭제할 수 있다.
- [ ] 여러 컴포넌트가 함께 쓰는 state를 공통 부모로 끌어올리고, 함수를 props로 내려 줄 수 있다.

## 오늘 쓰는 말 (용어 사전)
| 용어 | 쉬운 뜻 |
|---|---|
| 폼 (Form) | 입력창과 제출 버튼을 묶은 `<form>` (Day 06) |
| 제어 컴포넌트 (Controlled component) | 입력창에 보이는 값을 **state가 쥐고 있는** 입력창. `value={state}` + `onChange` |
| `onChange` | 입력창 값이 바뀔 때마다(글자 하나 칠 때마다) 실행. Day 06의 `input` 이벤트와 같아요 |
| `event.target.value` | 이벤트가 일어난 입력창(`target`)의 지금 글자 |
| `onSubmit` | 폼을 제출할 때(Enter, 제출 버튼) 실행 |
| `event.preventDefault()` | 브라우저의 **기본 동작**(제출 시 페이지 새로고침)을 막기 (Day 06) |
| `trim()` | 글자 앞뒤 빈칸을 잘라 낸 새 글자 |
| 불변성 (Immutability) | state 안의 배열·객체를 **직접 고치지 않고** 새로 만들어 바꾸는 규칙 |
| 전개 연산자 `...` | `[...todos, newTodo]` — 기존 배열을 펼쳐 넣고 새 항목을 붙인 **새 배열** (Day 04) |
| state 끌어올리기 (Lifting state up) | 여러 컴포넌트가 같이 쓰는 state를 **가장 가까운 공통 부모**로 옮기는 것 |
| 콜백 props | `onAdd={handleAdd}` 처럼 **함수**를 props로 넘기는 것. 자식이 부모에게 "이거 해 줘"라고 연락하는 창구 |
| `crypto.randomUUID()` | 겹치지 않는 긴 글자 id를 만들어 주는 브라우저 기능 (react.dev가 key용으로 권하는 방법 중 하나) |

---

## 준비하기

1. VS Code로 `react-basic` 폴더를 열고, 어제 개발 서버는 `Ctrl + C` 로 끕니다.
2. 오늘 프로젝트를 만들고 켭니다. (`Oxlint`, `No`)

```bash
npm create vite@latest day15-todo -- --template react
cd day15-todo
npm install
npm run dev
```

3. 첫 화면 비우기
   - `src/App.jsx` 를 열어 내용을 **먼저 전부 지우고 저장** → 그다음 `src/App.css` 삭제 (순서가 바뀌면 App.jsx 가 지워진 App.css 를 찾느라 오류 창이 떠요. App.jsx 를 비운 동안 화면이 하얗게 되는 건 정상이에요. App.jsx 는 Step 1에서 새로 써요)
   - `src/index.css` 는 내용을 모두 지우고 강의 자료 `examples/index.css` 를 **통째로 복사해 붙여 넣기**
   - `src/components` 폴더 만들기 (Step 7에서 써요)

---

## 1. 제어 컴포넌트 — 입력값을 state로

### 개념 이해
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
`src/App.jsx` 의 내용을 **전부 지우고**, 먼저 위쪽을 칩니다.

```jsx
import { useState } from 'react';

function App() {
  const [text, setText] = useState('');

  return (
    <div className="page">
      <h1>할 일 목록</h1>
```

**바로 아래에** 입력창을 칩니다.

```jsx
      <input
        className="todo-input"
        type="text"
        placeholder="할 일을 입력하세요"
        value={text}
        onChange={(event) => setText(event.target.value)}
      />
```

**바로 아래에** 미리보기 문장과 마무리를 칩니다.

```jsx
      <p className="preview">
        입력한 글자: {text} ({text.length}자)
      </p>
    </div>
  );
}

export default App;
```

### 🔍 결과 확인
입력창에 `React` 를 쳐 보세요. 칠 때마다 아래 문장이 `입력한 글자: R (1자)` → … → `입력한 글자: React (5자)` 로 **실시간으로** 바뀌어요.

### 한 줄씩 뜯어보기
| 코드 | 뜻 |
|---|---|
| `useState('')` | 처음엔 빈 글자. react.dev: 제어 입력창의 `value` 는 `undefined`/`null` 이 아니어야 해서 빈 글자 `''` 로 시작해요 |
| `value={text}` | 입력창에 보이는 글자 = state |
| `onChange={(event) => setText(event.target.value)}` | 글자가 바뀔 때마다 새 글자로 state 바꾸기 |

### 💥 일부러 틀려 보기
입력창의 `onChange={...}` 줄을 지우고 저장한 뒤, 입력창에 글자를 쳐 보세요. **아무것도 안 쳐져요!** 콘솔에는:

```
You provided a `value` prop to a form field without an `onChange` handler. This will render a read-only field. If the field should be mutable use `defaultValue`. Otherwise, set either `onChange` or `readOnly`.
```

"`value` 는 줬는데 `onChange` 가 없어서 **읽기 전용** 입력창이 됐어요"라는 뜻이에요. 화면에 보이는 값 = state인데, state를 바꾸는 사람이 없으니 글자가 안 바뀌는 거예요. `onChange` 줄을 다시 써 두세요.

### ✍️ 따라 치기 — Step 2. 입력값 지우기 버튼
`src/App.jsx` 의 `<input ... />` **바로 아래에**(`/>` 다음 줄) 버튼을 추가합니다.

```jsx
      <button className="btn btn-light" type="button" onClick={() => setText('')}>
        지우기
      </button>
```

### 🔍 결과 확인
글자를 치고 `지우기` 를 누르면 입력창과 미리보기가 **함께** 비워져요. 입력창을 직접 건드리지 않고 state만 `''` 로 바꿨는데요! 화면이 state를 따라오기 때문이에요.

---

## 2. 폼 제출하기

### 개념 이해
Enter 키로도 추가되게 하려면 `<form>` 으로 감싸요. 폼은 제출되면 **페이지를 새로고침**하는 기본 동작이 있어서, Day 06처럼 `preventDefault()` 로 막아요.

| Day 06 (JS) | React |
|---|---|
| `form.addEventListener('submit', (event) => {...})` | `<form onSubmit={handleSubmit}>` |
| `event.preventDefault();` | **똑같이** `event.preventDefault();` |

### ✍️ 따라 치기 — Step 3. 폼 제출 막고 값 쓰기
1. `src/App.jsx` 의 `const [text, setText] = useState('');` **바로 아래에** 제출 함수를 만듭니다.

```jsx
  function handleSubmit(event) {
    event.preventDefault();
    console.log('추가할 할 일:', text);
    setText('');
  }
```

2. return 안에서 Step 2의 `지우기` 버튼과 `<p className="preview">...</p>` 를 **지웁니다.**
3. `<input ... />` 을 `<form>` 으로 감싸고, 그 안 맨 끝에 제출 버튼을 둡니다.

```jsx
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
`React 복습` 을 치고 **Enter**(또는 `추가` 버튼)를 누르면 콘솔에 `추가할 할 일: React 복습` 이 찍히고 입력창이 비워져요.

### 💥 일부러 틀려 보기
`event.preventDefault();` 줄 앞에 `//` 를 붙여 주석으로 만들고 저장한 뒤, 다시 쳐서 Enter 를 눌러 보세요. 화면이 **깜빡**하며 새로고침되고, (보통은) 콘솔에 찍혔던 글자도 사라져요. (오류 메시지는 없어요.) 브라우저가 폼을 "제출"하고 페이지를 다시 연 거예요. `//` 를 지워 원래대로 돌려 두세요.

### 💡 type="submit" 과 type="button"
폼 **안**의 `<button>` 은 `type` 을 안 쓰면 제출 버튼이 돼요. 그래서 제출용은 `type="submit"`, 그냥 누르는 버튼은 `type="button"` 으로 **꼭 밝혀** 써요. (Day 12 Button 에 `type="button"` 을 붙였던 이유!)

---

## 3. 할 일 목록 — 배열 state 다루기

### 개념 이해
할 일 하나는 객체 `{ id, text, done }`, 여러 개는 배열이에요. 배열 state를 바꿀 때 규칙이 하나 있어요.

> **state 안의 배열·객체는 직접 고치지 않는다. 새로 만들어 set 함수에 넘긴다.**

| 하고 싶은 것 | ❌ 직접 고치기 | ✅ 새 배열 만들기 |
|---|---|---|
| 추가 | `todos.push(newTodo)` | `setTodos([...todos, newTodo])` |
| 하나 바꾸기 | `todo.done = true` | `setTodos(todos.map(...))` |
| 하나 지우기 | `todos.splice(...)` | `setTodos(todos.filter(...))` |

React는 "**새 값이 들어왔나?**"를 보고 다시 그려요. 원래 배열을 고쳐서 그대로 넘기면 "같은 배열이네" 하고 **안 그릴 수 있어요.** Day 08 Step 9에서 `products.map(...)` 으로 새 배열을 만든 것도 이 습관을 위해서였어요.

### ✍️ 따라 치기 — Step 4. 할 일 배열 state 만들기
`src/App.jsx` 의 `const [text, setText] = useState('');` **바로 아래에** 추가합니다.

```jsx
  const [todos, setTodos] = useState([
    { id: 1, text: 'React 복습하기', done: false },
    { id: 2, text: 'Figma 시안 정리하기', done: true },
  ]);
```

`</form>` **바로 아래에** 목록을 칩니다.

```jsx
      <ul className="todo-list">
        {todos.map((todo) => (
          <li key={todo.id} className={todo.done ? 'todo-item is-done' : 'todo-item'}>
            <span className="todo-text">{todo.text}</span>
          </li>
        ))}
      </ul>
```

### 🔍 결과 확인
흰 상자 두 개: `React 복습하기`, 그리고 회색 취소선이 그어진 `Figma 시안 정리하기` (`done: true` 라서 `is-done` 클래스).

### ✍️ 따라 치기 — Step 5. 할 일 추가하기
`handleSubmit` 함수 안을 아래로 **바꿉니다.** (`console.log` 줄은 없애요.)

```jsx
  function handleSubmit(event) {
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
입력창에 빈칸만 `   ` 세 번 치고 Enter 를 누르면 어떻게 될까요? 먼저 적어 보세요.

### 🔍 결과 확인
`포트폴리오 업데이트` 를 치고 Enter → 목록 맨 아래에 추가되고 입력창이 비워져요. 빈칸만 치고 Enter 하면 **아무 일도 안 일어나요.** (`trim()` 하면 `''` 이라 `return` 으로 멈추니까요.)

### 한 줄씩 뜯어보기
| 코드 | 뜻 |
|---|---|
| `text.trim()` | 앞뒤 빈칸 자르기 → `'  안녕 '` 은 `'안녕'` |
| `return;` | 함수를 **여기서 끝내기.** 아래 줄은 실행 안 돼요 |
| `crypto.randomUUID()` | `'3b0c6f2e-...'` 같은 겹치지 않는 id. key로 써요 |
| `[...todos, newTodo]` | 기존 할 일을 펼쳐 넣고 끝에 새 할 일을 붙인 **새 배열** |

> 💡 `crypto.randomUUID()` 는 `http://localhost` 나 `https://` 주소에서 동작해요. `npm run dev` 로 연 주소(`localhost:5173`)에서는 문제없어요.

### ✍️ 따라 치기 — Step 6. 완료 체크와 삭제하기
1. `handleSubmit` 함수 **아래에** 함수 두 개를 추가합니다.

```jsx
  function handleToggle(id) {
    setTodos(todos.map((todo) => (todo.id === id ? { ...todo, done: !todo.done } : todo)));
  }

  function handleDelete(id) {
    setTodos(todos.filter((todo) => todo.id !== id));
  }
```

2. 목록의 `<li ...>` 안, `<span className="todo-text">...</span>` 한 줄을 아래로 바꿉니다. 먼저 체크박스와 글자를 `<label>` 로 감싸요.

```jsx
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

```jsx
            <button className="delete-btn" type="button" onClick={() => handleDelete(todo.id)}>
              삭제
            </button>
```

### 🔍 결과 확인
체크박스를 누르면 취소선이 생겼다 사라지고, `삭제` 를 누르면 그 줄만 없어져요.

### 한 줄씩 뜯어보기
| 코드 | 뜻 |
|---|---|
| `todo.id === id ? { ...todo, done: !todo.done } : todo` | 누른 할 일이면 `done` 만 뒤집은 **새 객체**, 아니면 그대로 (Day 08 Step 9의 좋아요와 같은 모양) |
| `todos.filter((todo) => todo.id !== id)` | 누른 할 일만 **빼고** 남긴 새 배열 |
| `checked={todo.done}` | 체크박스는 `value` 대신 `checked` 로 제어해요 |
| `onClick={() => handleDelete(todo.id)}` | 인자를 넘겨야 해서 화살표 함수로 감싸요. `onClick={handleDelete(todo.id)}` 는 Day 13의 무한 반복 실수! |

### 🔧 바꿔보기
- Step 4의 처음 할 일 배열에 `{ id: 3, text: '물 마시기', done: false },` 를 추가해 보세요. (id 는 겹치지 않게 3)
- `.todo-item.is-done .todo-text` 의 취소선이 싫다면 `src/index.css` 에서 `text-decoration: line-through;` 를 지워 보세요.

---

## 4. state 끌어올리기 — 컴포넌트로 나눠도 데이터는 하나

### 개념 이해
App.jsx 가 길어졌으니 Day 12처럼 **폼**(TodoForm)과 **할 일 한 줄**(TodoItem)을 컴포넌트로 나눠요. 그런데 `todos` 는 어디에 둬야 할까요?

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
**① `src/components/TodoForm.jsx`** 를 새로 만들고 칩니다. 위쪽(state 와 제출 함수):

```jsx
import { useState } from 'react';

function TodoForm({ onAdd }) {
  const [text, setText] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    const trimmed = text.trim();
    if (trimmed === '') {
      return;
    }
    onAdd(trimmed);
    setText('');
  }
```

**바로 아래에** return 과 export. App.jsx 에 있던 `<form>...</form>` 을 **잘라내 붙여 넣고**(Ctrl + X → Ctrl + V) 들여쓰기만 맞춰도 돼요. 직접 쓴 코드를 옮기는 거라 괜찮아요.

```jsx
  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      ...(App.jsx 에 있던 input 과 추가 버튼 그대로)...
    </form>
  );
}

export default TodoForm;
```

**② `src/components/TodoItem.jsx`** 를 새로 만들고 칩니다. App.jsx 의 `<li>...</li>` 를 옮겨 오는데, `handleToggle` → `onToggle`, `handleDelete` → `onDelete` 로 **이름이 바뀌어요.**

```jsx
function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <li className={todo.done ? 'todo-item is-done' : 'todo-item'}>
      <label className="todo-label">
        <input type="checkbox" checked={todo.done} onChange={() => onToggle(todo.id)} />
        <span className="todo-text">{todo.text}</span>
      </label>
```

**바로 아래에**:

```jsx
      <button className="delete-btn" type="button" onClick={() => onDelete(todo.id)}>
        삭제
      </button>
    </li>
  );
}

export default TodoItem;
```

**③ `src/App.jsx`** 를 고칩니다.
- 맨 위 `import { useState } ...` **아래에** 두 줄 추가:

```jsx
import TodoForm from './components/TodoForm.jsx';
import TodoItem from './components/TodoItem.jsx';
```

- `const [text, setText] = useState('');` 줄을 **지웁니다.** (이제 TodoForm 안에 있어요)
- `handleSubmit` 함수를 **지우고**, 그 자리에 `handleAdd` 를 만듭니다. 글자 검사와 비우기는 TodoForm 이 하니까 여기선 추가만 해요.

```jsx
  function handleAdd(text) {
    const newTodo = { id: crypto.randomUUID(), text, done: false };
    setTodos([...todos, newTodo]);
  }
```

- return 안의 `<form>...</form>` 자리에 한 줄, `<ul>` 안의 `todos.map(...)` 을 아래로 바꿉니다.

```jsx
      <TodoForm onAdd={handleAdd} />
      <ul className="todo-list">
        {todos.map((todo) => (
          <TodoItem key={todo.id} todo={todo} onToggle={handleToggle} onDelete={handleDelete} />
        ))}
      </ul>
```

### 🔍 결과 확인
화면과 동작은 Step 6과 **완전히 똑같아요.** 추가·체크·삭제가 모두 되면 성공. 코드만 세 파일로 정리됐어요.

### 한 줄씩 뜯어보기
| 코드 | 뜻 |
|---|---|
| `<TodoForm onAdd={handleAdd} />` | App 의 함수를 `onAdd` 라는 이름으로 **내려 주기** |
| `onAdd(trimmed)` (TodoForm 안) | 받은 함수를 부르면 → 실제로는 App 의 `handleAdd` 가 실행돼요 |
| `{ id: ..., text, done: false }` | `text: text` 를 줄여 쓴 모양. 이름이 같으면 한 번만 써도 돼요 |
| `on` + 무엇 (props 이름) / `handle` + 무엇 (함수 이름) | React에서 흔히 쓰는 이름 짓기 약속 |

### ✍️ 따라 치기 — Step 8. 남은 할 일 개수 보여 주기
`src/App.jsx` 의 `const [todos, setTodos] = useState([...]);` **바로 아래에** 계산 한 줄을 추가합니다.

```jsx
  const remainingCount = todos.filter((todo) => !todo.done).length;
```

return 안의 `<h1>할 일 목록</h1>` **바로 아래에** 요약 문장을 추가합니다.

```jsx
      <p className="summary">
        남은 할 일 {remainingCount}개 / 전체 {todos.length}개
      </p>
```

`</ul>` **바로 아래에** 빈 목록 안내를 추가합니다. (Day 14의 `&&`)

```jsx
      {todos.length === 0 && <p className="empty">할 일이 없어요. 하나 추가해 볼까요?</p>}
```

### 🤔 예상해 보기
처음 화면에서 `React 복습하기` 를 체크하면 요약 문장은 어떻게 바뀔까요?

### 🔍 결과 확인
처음 `남은 할 일 1개 / 전체 2개` → `React 복습하기` 체크 → `남은 할 일 0개 / 전체 2개`. 다 삭제하면 `할 일이 없어요. 하나 추가해 볼까요?`

### 💡 왜 끌어올려야 했을까?
만약 `todos` 를 TodoForm 안에 뒀다면, App 은 개수를 셀 수 없고 TodoItem 은 체크할 수 없었을 거예요. **데이터는 그 데이터를 쓰는 컴포넌트들의 공통 부모에.** 이게 오늘의 핵심이에요. Day 16에서는 상품 목록(`products`)과 좋아요를 이 방식으로 다뤄요.

### 🔧 바꿔보기
- Step 8의 요약 문장을 `완료 {todos.length - remainingCount}개 / 남은 할 일 {remainingCount}개` 로 바꿔 보세요. 완료 개수도 **계산**으로 바로 나와요. state를 하나도 안 늘렸죠?
- Step 8의 빈 목록 문구 `{todos.length === 0 && ...}` 를 `{remainingCount === 0 && <p className="empty">오늘 할 일 끝! 🎉</p>}` 로 바꿔 보세요. 언제 보일까요? (→ 남은 할 일이 0개일 때. 처음 화면에서 `React 복습하기` 를 체크하면 바로 보여요) 확인했으면 원래대로 돌려 두세요.

---

## 실습 과제

### 기본 과제 — 방명록
강의 자료 `exercises/` 폴더를 VS Code로 열고, 터미널에서 `npm install` → `npm run dev`.
`src/components/GuestForm.jsx` 와 `src/App.jsx` 의 **TODO** 를 번호 순서대로 채우세요. (CSS는 준비돼 있어요.)
`<textarea>` 도 `<input>` 과 똑같이 `value` + `onChange` 로 제어해요.

할 일 요약:
1. `GuestForm.jsx`: `name`, `message` state 두 개 만들기
2. `GuestForm.jsx`: 이름 입력창과 메시지 textarea 를 제어 컴포넌트로 (`value` + `onChange`)
3. `GuestForm.jsx`: 제출 시 새로고침 막기 → 빈칸이면 멈추기 → `onAdd({ name, message })` → 입력창 비우기
4. `App.jsx`: `useState` import + `entries` state 만들기 (처음 글 1개)
5. `App.jsx`: `handleAdd` 에서 id 를 붙여 새 배열로 추가
6. `App.jsx`: 글 개수 보여 주기 + `entries.map` 으로 목록 그리기 + 삭제 버튼(`filter`)

### 도전 과제 — 방명록 업그레이드
`exercises/challenge.md` 를 읽고 직접 설계해 보세요. (힌트만 있어요!)
- 남은 글자 수, 100자 넘으면 제출 버튼 비활성화 (`disabled`)
- 글마다 공감 버튼 + 맨 위에 공감 합계 → **state 끌어올리기** 연습

정답은 `solutions/` 폴더에 있어요(`npm install` → `npm run dev`). **먼저 스스로 끝까지 해 본 다음** 비교하세요.

---

## 자주 나는 오류

| 증상 (실제 메시지) | 원인 | 해결 |
|---|---|---|
| 입력창에 글자가 안 쳐짐 + 콘솔: ``You provided a `value` prop to a form field without an `onChange` handler. ...`` | `value` 만 있고 `onChange` 가 없음 | `onChange={(event) => setText(event.target.value)}` |
| 추가를 누르면 화면이 깜빡이고 내용이 사라짐 (오류 없음) | `event.preventDefault()` 를 빠뜨림 | 제출 함수 첫 줄에 `event.preventDefault();` |
| 일반 버튼을 눌렀는데 폼이 제출됨 | 폼 안 버튼에 `type` 을 안 씀 (기본값이 submit) | `type="button"` 명시 |
| 추가했는데 목록이 안 바뀜, 오류 없음 | `todos.push(...)` 로 원래 배열을 고침 | `setTodos([...todos, newTodo])` |
| 화면은 그대로이고 `추가` 를 눌러도 아무 반응이 없음(입력창도 안 비워짐) + 콘솔: `Uncaught TypeError: onAdd is not a function` | 부모에서 `<TodoForm />` 에 `onAdd` 를 안 넘김, 또는 이름 오타 | `<TodoForm onAdd={handleAdd} />` — 넘기는 이름과 받는 이름을 똑같이 |
| 화면이 하얗고 콘솔: `Uncaught Error: Too many re-renders. ...` | `onClick={handleDelete(todo.id)}` 처럼 바로 실행 | `onClick={() => handleDelete(todo.id)}` |
| 콘솔: `Each child in a list should have a unique "key" prop.` | `<TodoItem>` 에 key 를 안 붙임 | `<TodoItem key={todo.id} ... />` |

## 오늘의 체크리스트
- [ ] `value` + `onChange` 로 제어 컴포넌트를 만들 수 있다
- [ ] `<form onSubmit>` 에서 `event.preventDefault()` 를 쓸 수 있다
- [ ] 배열 state를 추가(`[...]`)·수정(`map`)·삭제(`filter`)로 새 배열을 만들어 바꿀 수 있다
- [ ] 여러 컴포넌트가 쓰는 state를 공통 부모로 끌어올리고, 함수를 props로 내려 줄 수 있다

---

## 오늘 작업 커밋하기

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
다음 시간에는 Day 11~15를 **복습**해요(React 복습 ①). 결과를 맞혀 보는 문제를 풀고, 작은 앱을 처음부터 만들며 props·state·폼을 손에 붙여요.
그다음은 React 기초의 마지막 회차예요. 지금까지는 데이터를 코드 안에 직접 썼는데, 그 회차에서는 `useEffect` 와 `fetch` 로 `products.json` 을 **불러오고**, 로딩·오류 상태를 다루며, **Day 08 상품 카드 목록 앱을 React로 다시 만들어** 두 코드를 나란히 비교합니다.
