// ===== Step 9. 카운터 버튼을 컴포넌트로 빼기 =====
// count state 는 Counter 가 그대로 가지고, 버튼 묶음(CounterButtons)에 지금 값과 set 함수를 넘겨요.
import { useState } from 'react';
import CounterButtons from './CounterButtons.tsx';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="counter">
      <p className="counter-number">{count}</p>
      <CounterButtons count={count} setCount={setCount} />
    </div>
  );
}

export default Counter;
