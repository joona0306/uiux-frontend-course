// ===== Step 6. 완료 체크와 삭제하기 =====
// 바꾸기 = map 으로 그 항목만 새 객체로 / 지우기 = filter 로 그 항목만 빼기 (둘 다 새 배열)
import { useState } from 'react';

function App() {
  const [text, setText] = useState('');
  const [todos, setTodos] = useState([
    { id: 1, text: 'React 복습하기', done: false },
    { id: 2, text: 'Figma 시안 정리하기', done: true },
  ]);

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

  function handleToggle(id) {
    setTodos(todos.map((todo) => (todo.id === id ? { ...todo, done: !todo.done } : todo)));
  }

  function handleDelete(id) {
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
