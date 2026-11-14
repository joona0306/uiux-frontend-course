// ===== Step 8. 결과 개수와 빈 목록 메시지 =====
// 개수는 visibleProducts.length 로 계산, "없어요" 문구는 && 로 0개일 때만.
import { useState } from 'react';
import products from './data/products.json';
import ProductCard from './components/ProductCard.jsx';

const categories = ['전체', '상의', '하의', '신발', '가방'];

function App() {
  const [selectedCategory, setSelectedCategory] = useState('전체');

  const visibleProducts = products.filter(
    (product) => selectedCategory === '전체' || product.category === selectedCategory
  );

  return (
    <>
      <header className="header">
        <h1>MY SHOP</h1>
      </header>

      <nav className="filters">
        {categories.map((category) => (
          <button
            key={category}
            className={category === selectedCategory ? 'filter-btn is-active' : 'filter-btn'}
            type="button"
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </nav>

      <p className="result-count">{visibleProducts.length}개 상품</p>

      <ul className="product-list">
        {visibleProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </ul>

      {visibleProducts.length === 0 && <p className="empty">조건에 맞는 상품이 없어요.</p>}
    </>
  );
}

export default App;
