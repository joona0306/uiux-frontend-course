// ===== Step 8. 결과 개수와 빈 목록 메시지 =====
// 개수는 visibleProducts.length 로 계산, "없어요" 문구는 && 로 0개일 때만.
import { useState } from 'react';
import { products } from './data/products.ts';
import ProductCard from './components/ProductCard.tsx';
import type { Category } from './types.ts';

// 버튼에 쓸 값 = '전체' 또는 Category 넷 중 하나
type CategoryFilter = '전체' | Category;

// readonly = 이 배열은 바꾸지 않는다는 표시 (push 같은 고치기를 막아요)
const categories: readonly CategoryFilter[] = ['전체', '상의', '하의', '신발', '가방'];

// Record<열쇠, 값> — 다섯 카테고리마다 이모지 하나씩. 하나라도 빠지면 타입 오류
const categoryEmojis: Record<CategoryFilter, string> = {
  전체: '🛍️',
  상의: '👕',
  하의: '👖',
  신발: '👟',
  가방: '👜',
};

function App() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('전체');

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

      <p className="result-count">
        {categoryEmojis[selectedCategory]} {visibleProducts.length}개 상품
      </p>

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
