// ===== Step 7. 컴포넌트로 나누고 state 끌어올리기 =====
// 입력 중인 글자(text)는 폼만 쓰니까 폼 안에 두고,
// "추가해 줘"는 부모(App)가 넘겨준 onAdd 함수를 불러서 알려요.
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

  return (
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
  );
}

export default TodoForm;
