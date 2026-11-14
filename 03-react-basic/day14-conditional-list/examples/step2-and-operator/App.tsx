// ===== Step 2. && 로 있을 때만 보여 주기 =====
// {조건 && A} — 조건이 참일 때만 A 를 그리고, 거짓이면 아무것도 안 그려요.
// ⚠️ 왼쪽에는 꼭 참/거짓이 나오는 식(cartCount > 0)을 써요. cartCount 만 쓰면 0 이 화면에 나와요.

function App() {
  const isLoggedIn = true;
  const cartCount = 3;

  return (
    <>
      <header className="header">
        <h1>MY SHOP</h1>
        <p>{isLoggedIn ? '민지님, 반가워요!' : '로그인해 주세요.'}</p>
      </header>
      {cartCount > 0 && <p className="result-count">장바구니에 {cartCount}개 담겨 있어요.</p>}
    </>
  );
}

export default App;
