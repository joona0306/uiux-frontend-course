// ===== Step 6. 카테고리 필터 만들기 =====
// 어떤 버튼이 눌렸는지 기억(useState)해야 하니 클라이언트 컴포넌트예요.
// state 이름은 Day 08·16 과 같게: selectedCategory / setSelectedCategory
'use client';

import { useState } from 'react';
import ProductCard from '@/components/ProductCard';

const categories = ['전체', '상의', '하의', '신발', '가방'];

export default function ProductBrowser({ products }) {
  const [selectedCategory, setSelectedCategory] = useState('전체');

  // '전체'면 모두, 아니면 고른 카테고리만 남기기 (Day 16과 같은 생각)
  const visibleProducts = products.filter(
    (product) => selectedCategory === '전체' || product.category === selectedCategory
  );

  return (
    <>
      <header className="header">
        <h1>MY SHOP</h1>
        {/* 검색창은 모양만 있어요. 동작은 기본 과제에서 만들어요 */}
        <input className="search" type="text" placeholder="상품 이름 검색" />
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

      {visibleProducts.length === 0 && (
        <p className="empty">조건에 맞는 상품이 없어요.</p>
      )}
    </>
  );
}
