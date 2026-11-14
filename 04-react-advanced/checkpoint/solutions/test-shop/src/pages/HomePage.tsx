// 상품 목록 — 카테고리 버튼 + 검색(기능 1) + 반응형 grid
import { useState } from 'react';
import { products } from '../data/products.ts';
import ProductCard from '../components/ProductCard.tsx';
import type { Category } from '../types.ts';

type CategoryFilter = '전체' | Category;

const categories: CategoryFilter[] = ['전체', '상의', '하의', '신발', '가방'];

type HomePageProps = {
  likedIds: number[];
  onToggleLike: (id: number) => void;
};

function HomePage({ likedIds, onToggleLike }: HomePageProps) {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('전체');
  // 기능 1. 검색어 — 입력창 state 에는 그대로, 거를 때만 trim()
  const [searchText, setSearchText] = useState('');

  const visibleProducts = products.filter((product) => {
    const matchCategory = selectedCategory === '전체' || product.category === selectedCategory;
    const matchSearch = product.name.includes(searchText.trim());
    return matchCategory && matchSearch;
  });

  return (
    <section>
      {/* 기능 1. 제어 컴포넌트 (value + onChange) */}
      <input
        className="mb-4 w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 sm:w-60"
        type="text"
        placeholder="상품 이름 검색"
        value={searchText}
        onChange={(event) => setSearchText(event.target.value)}
      />

      <nav className="mb-4 flex flex-wrap gap-2">
        {categories.map((category) => (
          <button
            key={category}
            className={`cursor-pointer rounded-full border px-4 py-2 text-sm ${
              category === selectedCategory
                ? 'border-gray-900 bg-gray-900 text-white'
                : 'border-gray-300 bg-white hover:bg-gray-100'
            }`}
            type="button"
            // 버그 2 고침: 괄호를 붙여 바로 부르면 그리는 중에 실행돼 무한 반복 → 화살표 함수로 감싸기
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </nav>

      <p className="mb-4 text-sm text-gray-500">{visibleProducts.length}개 상품</p>

      {/* 버그 4 고침: 모바일 우선 — 접두사 없는 class 가 모바일. 1칸 → sm 2칸 → lg 4칸 */}
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {visibleProducts.map((product) => (
          // 버그 3 고침: 목록 항목마다 겹치지 않는 key
          <ProductCard
            key={product.id}
            product={product}
            liked={likedIds.includes(product.id)}
            onToggleLike={onToggleLike}
          />
        ))}
      </ul>

      {/* 기능 1. 결과가 0개일 때 안내 — 비교식(=== 0)으로 */}
      {visibleProducts.length === 0 && (
        <p className="py-10 text-center text-gray-500">조건에 맞는 상품이 없어요.</p>
      )}
    </section>
  );
}

export default HomePage;
