// 상품 목록 — 카테고리 버튼 + 반응형 grid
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

  const visibleProducts = products.filter((product) => {
    const matchCategory = selectedCategory === '전체' || product.category === selectedCategory;
    return matchCategory;
  });

  return (
    <section>
      {/* 기능 1. 여기에 검색창을 만드세요. */}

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
            onClick={setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </nav>

      <p className="mb-4 text-sm text-gray-500">{visibleProducts.length}개 상품</p>

      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-1 lg:grid-cols-4">
        {visibleProducts.map((product) => (
          <ProductCard
            product={product}
            liked={likedIds.includes(product.id)}
            onToggleLike={onToggleLike}
          />
        ))}
      </ul>

    </section>
  );
}

export default HomePage;
