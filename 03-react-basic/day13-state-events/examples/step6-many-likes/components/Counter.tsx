// ===== Step 4. 빼기·초기화 버튼 추가하기 =====
// 짧은 동작은 onClick 안에 화살표 함수로 바로 써도 돼요.
import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  function handleClick() {
    setCount(count + 1);
  }

  return (
    <div className="counter">
      <p className="counter-number">{count}</p>
      <div className="counter-buttons">
        <button className="btn" type="button" onClick={() => setCount(count - 1)}>
          -1
        </button>
        <button className="btn" type="button" onClick={handleClick}>
          +1
        </button>
        <button className="btn btn-light" type="button" onClick={() => setCount(0)}>
          초기화
        </button>
      </div>
    </div>
  );
}

export default Counter;
