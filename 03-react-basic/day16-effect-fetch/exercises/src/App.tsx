// Day 16 기본 과제 — 상품 카드 목록 앱을 React 로 (README 를 보지 않고 다시 만들어 보기)
// 데이터(public/products.json), 공통 CSS(src/index.css), formatPrice(src/utils.ts)는 준비돼 있어요.
// TODO 1 (먼저). 이 줄 바로 아래에 React 도구를 가져오세요: import { useEffect, useState } from 'react';
// TODO 6 (먼저). 그 아래에 카드도 가져오세요: import ProductCard from './components/ProductCard.tsx';
//   (아직 안 쓰는 import 가 있으면 npm run build 의 타입 검사가 오류를 내서, 처음에는 빼 두었어요.)
import type { Category, Product } from './types.ts';

type CategoryFilter = '전체' | Category;

const categories: CategoryFilter[] = ['전체', '상의', '하의', '신발', '가방'];

function App() {
  // TODO 1. state 다섯 개를 만드세요.
  //   searchText(''), selectedCategory('전체'), products([]), isLoading(true), error('')
  //   빈 배열로 시작하는 products 는 useState<Product[]>([]), selectedCategory 는 useState<CategoryFilter>('전체')


  // TODO 2. useEffect 로 처음 한 번 '/products.json' 을 불러와 products 에 넣으세요.
  //   - 받은 값에는 타입 이름표를 붙여요: const data: Product[] = await response.json();
  //   - response.ok 가 아니면 throw new Error(...)
  //   - 실패하면 error 에 '상품을 불러오지 못했어요. 잠시 후 다시 시도해 주세요.'
  //   - 성공하든 실패하든 마지막에 isLoading 을 false 로 (finally)
  //   - let ignore = false; 와 return () => { ignore = true; }; 정리도 잊지 마세요.


  // TODO 3. 검색어(이름 포함)와 카테고리를 모두 통과한 상품만 visibleProducts 로 계산하세요.
  //   지금은 빈 배열이에요. products.filter(...) 로 바꾸세요. 검색어는 trim() 해서 비교해요.
  const visibleProducts: Product[] = [];

  // TODO 4. 결과 문구를 정하세요.
  //   - 불러오는 중이면 '불러오는 중...', 오류면 error 문구
  //   - 그 밖에는 "8개 상품 · 좋아요 2개" 처럼 (좋아요 개수 = liked 가 true 인 상품 수, 전체 products 기준)
  const countText = `${visibleProducts.length}개 상품`;

  return (
    <>
      <header className="header">
        <h1>MY SHOP</h1>
        {/* TODO 5. 검색창을 제어 컴포넌트로 만드세요. (value + onChange, searchText 와 연결) */}
        <input className="search" type="text" placeholder="상품 이름 검색" />
      </header>

      <nav className="filters">
        {categories.map((category) => (
          // TODO 5 (이어서). 누르면 selectedCategory 가 바뀌고, 고른 버튼에만 is-active 가 붙게 하세요.
          <button key={category} className="filter-btn" type="button">
            {category}
          </button>
        ))}
      </nav>

      <p className="result-count">{countText}</p>

      <ul className="product-list">
        {/* TODO 6. visibleProducts 를 ProductCard 로 그리세요. (key, product, onToggleLike)
            onToggleLike 에 넘길 handleToggleLike(id: number) 함수는 이 컴포넌트 안(return 위)에 직접 만들어요.
            liked 만 뒤집은 새 배열 → setProducts */}
      </ul>

      {/* TODO 7. 로딩도 오류도 아니고 visibleProducts 가 0개일 때만
          <p className="empty">조건에 맞는 상품이 없어요.</p> 를 보여 주세요. */}
    </>
  );
}

export default App;
