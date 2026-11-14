// ===== Step 2. 일반 변수로 숫자 바꿔 보기 =====
// ⚠️ 일부러 "안 되는" 코드예요. 콘솔 숫자는 오르는데 화면은 0 그대로예요.
// React 는 일반 변수가 바뀐 걸 모르기 때문에 화면을 다시 그리지 않아요.

function Counter() {
  let count = 0;

  function handleClick() {
    count = count + 1;
    console.log('count:', count);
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
