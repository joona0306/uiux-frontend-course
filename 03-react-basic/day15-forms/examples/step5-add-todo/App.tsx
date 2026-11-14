// ===== Step 5. 할 일 추가하기 =====
// 배열 state 는 push 로 고치지 않고, 전개 연산자로 "새 배열"을 만들어 set 함수에 넘겨요.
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
    const trimmed = text.trim();
    if (trimmed === '') {
      return; // 빈칸이면 여기서 끝 — 아래 줄은 실행되지 않아요
    }
    const newTodo = { id: crypto.randomUUID(), text: trimmed, done: false };
    setTodos([...todos, newTodo]);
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
