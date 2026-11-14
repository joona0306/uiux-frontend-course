// ===== Step 3. useState로 카운터 만들기 =====
// count = 지금 값(읽기 전용), setCount = 값을 바꾸고 "다시 그려 줘"라고 React 에게 알리는 함수
import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  function handleClick() {
    setCount(count + 1);
  }

  return (
    <div className="counter">
      <p className="counter-number">{count}</p>
      <button className="btn" type="button" onClick={handleClick}>
        +1
      </button>
    </div>
  );
}

export default Counter;
