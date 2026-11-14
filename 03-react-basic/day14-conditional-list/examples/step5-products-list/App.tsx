// ===== Step 5. 상품 데이터를 목록으로 그리기 =====
// data/products.ts 가 내보낸 products(Product[], 상품 8개)를 가져와요.
// Step 1~2 연습 줄(인사말, 장바구니 문구)은 지웠어요.
import { products } from './data/products.ts';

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
        {/* products 가 Product[] 라서 map 안의 product 는 저절로 Product 로 추론돼요 */}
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
