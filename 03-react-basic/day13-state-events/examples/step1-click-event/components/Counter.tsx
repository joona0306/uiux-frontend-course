// ===== Step 1. 클릭 이벤트 연결하기 =====
// onClick 에는 함수 "이름"만 넘겨요. handleClick() 처럼 괄호를 붙이지 않아요.
// 핸들러를 JSX 밖(함수)으로 빼면 event 의 타입을 직접 적어요: "버튼(HTMLButtonElement)을 마우스로 누른 이벤트"
import type { MouseEvent } from 'react';

function Counter() {
  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    console.log('버튼을 눌렀어요!', event.currentTarget.textContent);
  }

  return (
    <div className="counter">
      <p className="counter-number">0</p>
      <button className="btn" type="button" onClick={handleClick}>
        +1
      </button>
    </div>
  );
}

export default Counter;
