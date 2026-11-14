// ===== Step 7. 카테고리 버튼으로 거르기 =====
// selectedCategory(state) → filter 로 visibleProducts 계산 → map 으로 그리기
// Day 08 의 getVisibleProducts() 와 같은 조건이에요.
import { useState } from 'react';
import { products } from './data/products.ts';
import ProductCard from './components/ProductCard.tsx';
import type { Category } from './types.ts';

// 버튼에 쓸 값 = '전체' 또는 Category 넷 중 하나
type CategoryFilter = '전체' | Category;

// readonly = 이 배열은 바꾸지 않는다는 표시 (push 같은 고치기를 막아요)
const categories: readonly CategoryFilter[] = ['전체', '상의', '하의', '신발', '가방'];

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

      <ul className="product-list">
        {visibleProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </ul>
    </>
  );
}

export default App;
