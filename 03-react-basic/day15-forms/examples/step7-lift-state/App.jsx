// ===== Step 7. 컴포넌트로 나누고 state 끌어올리기 =====
// todos 는 TodoForm(추가)과 TodoItem(체크·삭제)이 함께 쓰니까 "공통 부모"인 App 이 가져요.
import { useState } from 'react';
import TodoForm from './components/TodoForm.jsx';
import TodoItem from './components/TodoItem.jsx';

function App() {
  const [todos, setTodos] = useState([
    { id: 1, text: 'React 복습하기', done: false },
    { id: 2, text: 'Figma 시안 정리하기', done: true },
  ]);

  function handleAdd(text) {
    const newTodo = { id: crypto.randomUUID(), text, done: false };
    setTodos([...todos, newTodo]);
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
      <TodoForm onAdd={handleAdd} />
      <ul className="todo-list">
        {todos.map((todo) => (
          <TodoItem key={todo.id} todo={todo} onToggle={handleToggle} onDelete={handleDelete} />
        ))}
      </ul>
    </div>
  );
}

export default App;
