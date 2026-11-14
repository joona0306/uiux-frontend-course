// ===== Step 8. 남은 할 일 개수 보여 주기 =====
// todos 가 App 에 있으니 App 에서 바로 셀 수 있어요. (state 를 끌어올린 덕분!)
import { useState } from 'react';
import type { Todo } from './types.ts';
import TodoForm from './components/TodoForm.tsx';
import TodoItem from './components/TodoItem.tsx';

function App() {
  const [todos, setTodos] = useState<Todo[]>([
    { id: '1', text: 'React 복습하기', done: false },
    { id: '2', text: 'Figma 시안 정리하기', done: true },
  ]);

  const remainingCount = todos.filter((todo) => !todo.done).length;

  function handleAdd(text: string) {
    const newTodo = { id: crypto.randomUUID(), text, done: false };
    setTodos([...todos, newTodo]);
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
      <p className="summary">
        남은 할 일 {remainingCount}개 / 전체 {todos.length}개
      </p>
      <TodoForm onAdd={handleAdd} />
      <ul className="todo-list">
        {todos.map((todo) => (
          <TodoItem key={todo.id} todo={todo} onToggle={handleToggle} onDelete={handleDelete} />
        ))}
      </ul>
      {todos.length === 0 && <p className="empty">할 일이 없어요. 하나 추가해 볼까요?</p>}
    </div>
  );
}

export default App;
