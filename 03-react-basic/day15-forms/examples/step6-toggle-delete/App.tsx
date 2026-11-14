// ===== Step 6. 완료 체크와 삭제하기 =====
// 바꾸기 = map 으로 그 항목만 새 객체로 / 지우기 = filter 로 그 항목만 빼기 (둘 다 새 배열)
// updateTodo(id, changes: Partial<Todo>) — Partial<Todo> = Todo 의 모든 칸을 "있어도 되고 없어도 되게". 바꿀 칸만 넘겨요.
// todos.find(...) 는 못 찾으면 undefined → if (!target) return 으로 걸러 낸 뒤에만 target.done 을 써요(좁히기).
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
      return;
    }
    const newTodo = { id: crypto.randomUUID(), text: trimmed, done: false };
    setTodos([...todos, newTodo]);
    setText('');
  }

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
            <label className="todo-label">
              <input
                type="checkbox"
                checked={todo.done}
                onChange={() => handleToggle(todo.id)}
              />
              <span className="todo-text">{todo.text}</span>
            </label>
            <button className="delete-btn" type="button" onClick={() => handleDelete(todo.id)}>
              삭제
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
