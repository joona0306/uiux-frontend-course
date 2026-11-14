// ===== Step 7. 컴포넌트로 나누고 state 끌어올리기 =====
// TodoItem 은 state 가 없어요. 보여 줄 데이터(todo)와 할 일(onToggle, onDelete)을 모두 props 로 받아요.
import type { Todo } from '../types.ts';

type TodoItemProps = {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
};

function TodoItem({ todo, onToggle, onDelete }: TodoItemProps) {
  return (
    <li className={todo.done ? 'todo-item is-done' : 'todo-item'}>
      <label className="todo-label">
        <input type="checkbox" checked={todo.done} onChange={() => onToggle(todo.id)} />
        <span className="todo-text">{todo.text}</span>
      </label>
      <button className="delete-btn" type="button" onClick={() => onDelete(todo.id)}>
        삭제
      </button>
    </li>
  );
}

export default TodoItem;
