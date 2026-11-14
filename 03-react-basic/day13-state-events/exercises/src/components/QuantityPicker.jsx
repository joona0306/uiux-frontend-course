// Day 13 기본 과제 — 수량 선택기
// TODO 1. 이 주석 바로 아래에 react 에서 useState 를 import 하세요.


function QuantityPicker({ productName, price }) {
  // TODO 2. 수량을 담을 state 를 만드세요. 이름은 quantity / setQuantity, 처음 값은 1.


  function handlePlus() {
    // TODO 3. 수량을 1 늘리세요. 단, 수량이 10 보다 작을 때만! (if 를 써요)

  }

  function handleMinus() {
    // TODO 4. 수량을 1 줄이세요. 단, 수량이 1 보다 클 때만! (1 아래로 내려가면 안 돼요)

  }

  return (
    <div className="picker">
      <p className="picker-name">{productName}</p>
      <div className="picker-controls">
        <button className="picker-btn" type="button" onClick={handleMinus}>
          -
        </button>
        {/* TODO 2 (이어서). 아래 1 을 quantity 로 바꾸세요. */}
        <span className="picker-count">1</span>
        <button className="picker-btn" type="button" onClick={handlePlus}>
          +
        </button>
      </div>
      {/* TODO 5. 합계를 "합계 78,000원" 처럼 보여 주세요.
          가격 × 수량을 계산하고, 쉼표는 toLocaleString() 으로 찍어요. 예: {(price * quantity).toLocaleString()} */}
      <p className="picker-total">합계 0원</p>
    </div>
  );
}

export default QuantityPicker;
