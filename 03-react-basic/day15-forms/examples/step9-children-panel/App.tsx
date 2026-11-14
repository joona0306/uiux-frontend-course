// ===== Step 9. 층이 깊어지면 children으로 넘겨 층 줄이기 =====
// 목록(<ul> + TodoItem)은 App 이 직접 만들어 TodoPanel 의 children 으로 넣어요.
// TodoPanel 이 todos·onToggle·onDelete 를 "전달만" 하지 않아도 돼요.
import { useState } from 'react';
import type { Todo } from './types.ts';
import TodoForm from './components/TodoForm.tsx';
import TodoItem from './components/TodoItem.tsx';
import TodoPanel from './components/TodoPanel.tsx';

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
      <TodoPanel title="오늘 할 일">
        <ul className="todo-list">
          {todos.map((todo) => (
            <TodoItem key={todo.id} todo={todo} onToggle={handleToggle} onDelete={handleDelete} />
          ))}
        </ul>
        {todos.length === 0 && <p className="empty">할 일이 없어요. 하나 추가해 볼까요?</p>}
      </TodoPanel>
    </div>
  );
}

export default App;
