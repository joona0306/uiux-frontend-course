// Day 23 기본 과제 — 검색창 살리기
// 옆에 열어 두고, TODO 자리를 보고 내 components/ProductBrowser.tsx 의 같은 자리에 코드를 추가하세요.
// (오늘 따라 치기를 마친 상태 기준이라 TODO 위아래 코드가 내 파일과 같아요)
// 목표: 검색창에 "캔버스" 를 치면 이름에 "캔버스" 가 들어간 상품만 남는다. (카테고리 버튼과 함께 동작)
'use client';

import { useState } from 'react';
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
  // TODO 1. 검색어를 기억할 state 를 만드세요. 이름은 Day 16 과 같게 searchText / setSearchText, 처음 값은 빈 문자열 ''
  //   처음 값이 글자라서 <string> 은 안 적어도 돼요(추론).


  const visibleProducts = products.filter(
    // TODO 2. 지금은 카테고리만 검사해요. 아래 조건 뒤에 && 로
    //   "상품 이름(product.name)에 검색어가 들어 있는지" 조건을 더하세요.
    //   Day 16 처럼 거를 때만 앞뒤 빈칸을 없애요: product.name.includes(searchText.trim())
    //   힌트: 빈 문자열 '' 은 어떤 글자에도 들어 있다고 봐요(true). 그래서 검색어가 없으면 모두 통과해요.
    (product) => (selectedCategory === '전체' || product.category === selectedCategory)
  );

  return (
    <>
      <header className="header">
        <h1>MY SHOP</h1>
        {/* TODO 3. 입력창을 state 와 연결하세요. (Day 15 제어 컴포넌트) */}
        {/*   value={searchText} 와 onChange={(event) => setSearchText(event.target.value)} 를 추가 */}
        {/*   JSX 안에 바로 쓰는 화살표 함수라 event 의 타입은 TypeScript 가 알아서 알아요(추론). */}
        <input className="search" type="text" placeholder="상품 이름 검색" />
        <WishCount />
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
