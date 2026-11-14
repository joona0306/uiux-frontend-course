// ===== Step 4. 할 일 배열 state 만들기 =====
// state 에는 배열도 담을 수 있어요. 할 일 하나 = 객체 { id, text, done }
// 할 일 하나의 모양은 src/types.ts 의 Todo 타입. 배열 state 는 useState<Todo[]> 로 "Todo 들의 배열"이라고 적어요.
// id 는 Step 5 의 crypto.randomUUID()(글자)와 맞추려고 글자 '1', '2' 로 써요.
import { useState } from 'react';
import type { SubmitEvent } from 'react';
import type { Todo } from './types.ts';

function App() {
  const [text, setText] = useState('');
  const [todos, setTodos] = useState<Todo[]>([
    { id: '1', text: 'React 복습하기', done: false },
    { id: '2', text: 'Figma 시안 정리하기', done: true },
  ]);

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    console.log('추가할 할 일:', text);
    setText('');
  }

  return (
    <div className="page">
      <h1>할 일 목록</h1>
      <form className="todo-form" onSubmit={handleSubmit}>
        <input
          className="todo-input"
          type="text"
          placeholder="할 일을 입력하세요"
          value={text}
          onChange={(event) => setText(event.target.value)}
        />
        <button className="btn" type="submit">
          추가
        </button>
      </form>

      <ul className="todo-list">
        {todos.map((todo) => (
          <li key={todo.id} className={todo.done ? 'todo-item is-done' : 'todo-item'}>
            <span className="todo-text">{todo.text}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
