// Day 13 정답 — 수량 선택기
// TODO 1. useState 는 react 패키지에서 { } 로 이름을 골라 가져와요.
import { useState } from 'react';

// props 설명서 — 상품 이름은 글자, 가격은 숫자 (App 에서 price={39000} 처럼 숫자로 넘겨요)
type QuantityPickerProps = {
  productName: string;
  price: number;
};

function QuantityPicker({ productName, price }: QuantityPickerProps) {
  // TODO 2. 화면에 보이고 + 바뀌어야 하는 값 → state. 일반 변수로는 화면이 안 바뀌어요(Step 2).
  //   처음 값 1 을 보고 TS 가 quantity 를 number 로 추론해요. 타입을 따로 적지 않아도 돼요.
  const [quantity, setQuantity] = useState(1);

  function handlePlus() {
    // TODO 3. 조건을 만족할 때만 setQuantity 를 불러요. 안 부르면 화면도 그대로예요.
    if (quantity < 10) {
      setQuantity(quantity + 1);
    }
  }

  function handleMinus() {
    // TODO 4. 1 아래로 내려가지 않게 막기
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  }

  return (
    <div className="picker">
      <p className="picker-name">{productName}</p>
      <div className="picker-controls">
        <button className="picker-btn" type="button" onClick={handleMinus}>
          -
        </button>
        <span className="picker-count">{quantity}</span>
        <button className="picker-btn" type="button" onClick={handlePlus}>
          +
        </button>
      </div>
      {/* TODO 5. 합계는 따로 state 로 만들 필요가 없어요.
          price 와 quantity 로 "계산"하면 되니까요. 다시 그릴 때마다 새로 계산돼요. */}
      <p className="picker-total">합계 {(price * quantity).toLocaleString()}원</p>
    </div>
  );
}

export default QuantityPicker;
