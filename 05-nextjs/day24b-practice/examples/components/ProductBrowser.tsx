// 어떤 버튼이 눌렸는지 기억(useState)해야 하니 클라이언트 컴포넌트예요.
// state 이름은 Day 08·16 과 같게: selectedCategory / setSelectedCategory
'use client';

import { useState } from 'react';
// ===== Step 5. 검색 결과 페이지 — searchParams =====
import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import WishCount from '@/components/WishCount';
import type { Category, Product } from '@/types';

type CategoryFilter = '전체' | Category;

const categories: CategoryFilter[] = ['전체', '상의', '하의', '신발', '가방'];

type ProductBrowserProps = {
  products: Product[];
};

export default function ProductBrowser({ products }: ProductBrowserProps) {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('전체');

  // '전체'면 모두, 아니면 고른 카테고리만 남기기 (Day 16과 같은 생각)
  const visibleProducts = products.filter(
    (product) => selectedCategory === '전체' || product.category === selectedCategory
  );

  return (
    <>
      <header className="header">
        <h1>MY SHOP</h1>
        {/* Day 23의 검색창(모양만, 또는 기본 과제로 만든 것)은 그대로 둬요 */}
        <input className="search" type="text" placeholder="상품 이름 검색" />
        <WishCount />
        {/* ===== Step 5. 검색 결과 페이지 — searchParams ===== */}
        <Link className="header-link" href="/search">
          🔍 검색 페이지
        </Link>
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
