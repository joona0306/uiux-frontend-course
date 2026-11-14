// ===== Step 1. 삼항 연산자로 둘 중 하나 보여 주기 =====
// {조건 ? A : B} — 조건이 참이면 A, 거짓이면 B 를 그려요.

function App() {
  const isLoggedIn = true;

  return (
    <>
      <header className="header">
        <h1>MY SHOP</h1>
        <p>{isLoggedIn ? '민지님, 반가워요!' : '로그인해 주세요.'}</p>
      </header>
    </>
  );
}

export default App;
