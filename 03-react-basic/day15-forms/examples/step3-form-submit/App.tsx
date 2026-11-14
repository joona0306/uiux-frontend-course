// ===== Step 3. 폼 제출 막고 값 쓰기 =====
// <form onSubmit> + event.preventDefault() — Day 06 의 submit 이벤트와 같아요.
// Step 1~2 의 미리보기 문장과 지우기 버튼은 지웠어요.
// 이벤트 함수를 JSX 밖으로 빼면 TS 가 event 의 타입을 모르니 직접 적어요: SubmitEvent<HTMLFormElement>
import { useState } from 'react';
import type { SubmitEvent } from 'react';

function App() {
  const [text, setText] = useState('');

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    console.log('추가할 할 일:', text);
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
    </div>
  );
}

export default App;
