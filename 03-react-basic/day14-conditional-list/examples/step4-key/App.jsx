// ===== Step 4. key 붙이기 =====
// map 으로 만든 JSX 의 바깥 태그에 key 를 붙여요. 형제끼리 겹치지 않는 값이어야 해요.

function App() {
  const isLoggedIn = true;
  const cartCount = 3;
  const categories = ['상의', '하의', '신발', '가방'];

  return (
    <>
      <header className="header">
        <h1>MY SHOP</h1>
        <p>{isLoggedIn ? '민지님, 반가워요!' : '로그인해 주세요.'}</p>
      </header>
      {cartCount > 0 && <p className="result-count">장바구니에 {cartCount}개 담겨 있어요.</p>}

      <nav className="filters">
        {categories.map((category) => (
          <button key={category} className="filter-btn" type="button">
            {category}
          </button>
        ))}
      </nav>
    </>
  );
}

export default App;
