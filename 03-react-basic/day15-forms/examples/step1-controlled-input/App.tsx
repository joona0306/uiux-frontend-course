// ===== Step 1. 입력값을 state에 담기 =====
// value={text}        → 입력창에 보이는 글자는 항상 state 값
// onChange={...}      → 글자를 칠 때마다 state 를 새 글자로 바꾸기
// JSX 안에 바로 쓴 화살표 함수의 event 는 TS 가 타입을 알아서 알아내요(추론). 마우스를 올려 보세요.
import { useState } from 'react';

function App() {
  const [text, setText] = useState('');

  return (
    <div className="page">
      <h1>할 일 목록</h1>
      <input
        className="todo-input"
        type="text"
        placeholder="할 일을 입력하세요"
        value={text}
        onChange={(event) => setText(event.target.value)}
      />
      <p className="preview">
        입력한 글자: {text} ({text.length}자)
      </p>
    </div>
  );
}

export default App;
