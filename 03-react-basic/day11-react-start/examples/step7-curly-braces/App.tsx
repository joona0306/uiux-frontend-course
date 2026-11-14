// ===== Step 7. 중괄호 {} 안에 JS 쓰기 =====
// return 위에서 변수를 만들고, JSX 안에서는 {변수이름} 으로 꺼내 써요.
// 변수 이름 뒤의 : string, : number 는 "이 상자에는 글자/숫자만 넣어요"라는 타입 표기예요.

function App() {
  const userName: string = '민지';
  const ruleCount: number = 3;

  return (
    <div className="box">
      <h1>안녕, {userName}님!</h1>
      <p>지금까지 배운 JSX 규칙: {ruleCount}개</p>
      <p>이번 Step까지 배우면 {ruleCount + 1}개</p>
      <p>{`${userName}님의 React 첫날`}</p>
      {/* JSX 안의 주석은 이렇게 중괄호와 함께 써요 */}
      <img src="/images/landscape.jpg" alt="풍경 사진" />
    </div>
  );
}

export default App;
