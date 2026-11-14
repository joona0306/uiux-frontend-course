// ===== Step 1. 클릭 이벤트 연결하기 =====
// onClick 에는 함수 "이름"만 넘겨요. handleClick() 처럼 괄호를 붙이지 않아요.

function Counter() {
  function handleClick() {
    console.log('버튼을 눌렀어요!');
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
