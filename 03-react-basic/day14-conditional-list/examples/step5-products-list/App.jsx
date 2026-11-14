// ===== Step 5. 상품 데이터를 목록으로 그리기 =====
// JSON 파일도 import 로 가져올 수 있어요(Vite 기능). products 는 상품 8개가 든 배열이에요.
// Step 1~2 연습 줄(인사말, 장바구니 문구)은 지웠어요.
import products from './data/products.json';

function App() {
  const categories = ['상의', '하의', '신발', '가방'];

  return (
    <>
      <header className="header">
        <h1>MY SHOP</h1>
      </header>

      <nav className="filters">
        {categories.map((category) => (
          <button key={category} className="filter-btn" type="button">
            {category}
          </button>
        ))}
      </nav>

      <ul className="product-list">
        {products.map((product) => (
          <li key={product.id} className="product-card">
            {product.name}
          </li>
        ))}
      </ul>
    </>
  );
}

export default App;
