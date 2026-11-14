// ===== Step 1. 첫 컴포넌트 만들기 =====
// 컴포넌트 = 화면 조각을 돌려주는 함수. 이름은 꼭 대문자로 시작해요.

function Greeting() {
  return <p className="greeting">안녕하세요! 반가워요.</p>;
}

function App() {
  return (
    <div className="page">
      <h1>Day 12 컴포넌트</h1>
      <Greeting />
      <Greeting />
      <Greeting />
    </div>
  );
}

export default App;
