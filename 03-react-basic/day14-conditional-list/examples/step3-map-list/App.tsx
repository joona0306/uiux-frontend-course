// ===== Step 3. map으로 목록 만들기 =====
// 배열.map(항목 => JSX) — 배열의 값 하나하나를 JSX 로 바꾼 "새 배열"을 만들고, React 가 그걸 차례로 그려요.
// categories 는 타입을 안 적어도 TS 가 string[](글자 배열)로 추론해요. 그래서 category 는 string 이에요.
// ⚠️ 이 Step 에서는 아직 key 가 없어서 콘솔에 경고가 나와요. Step 4 에서 고쳐요.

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
          <button className="filter-btn" type="button">
            {category}
          </button>
        ))}
      </nav>
    </>
  );
}

export default App;
