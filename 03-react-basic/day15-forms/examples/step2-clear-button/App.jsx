// ===== Step 2. 입력값 지우기 버튼 =====
// state 를 '' 로 바꾸면 → value 가 '' 가 되어 입력창도 비워져요. (입력창을 직접 건드리지 않아요)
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
      <button className="btn btn-light" type="button" onClick={() => setText('')}>
        지우기
      </button>
      <p className="preview">
        입력한 글자: {text} ({text.length}자)
      </p>
    </div>
  );
}

export default App;
