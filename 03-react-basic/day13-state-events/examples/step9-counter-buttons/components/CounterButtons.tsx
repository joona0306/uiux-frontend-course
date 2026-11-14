// ===== Step 9. 카운터 버튼을 컴포넌트로 빼기 =====
// set 함수(setCount)를 props 로 통째로 받을 때의 타입 = Dispatch<SetStateAction<number>>
// "number state 를 바꾸는 값을 받아 처리하는 함수" = number 용 set 함수
import type { Dispatch, SetStateAction } from 'react';

type CounterButtonsProps = {
  count: number;
  setCount: Dispatch<SetStateAction<number>>;
};

function CounterButtons({ count, setCount }: CounterButtonsProps) {
  return (
    <div className="counter-buttons">
      <button className="btn" type="button" onClick={() => setCount(count - 1)}>
        -1
      </button>
      <button className="btn" type="button" onClick={() => setCount(count + 1)}>
        +1
      </button>
      <button className="btn btn-light" type="button" onClick={() => setCount(0)}>
        초기화
      </button>
    </div>
  );
}

export default CounterButtons;
