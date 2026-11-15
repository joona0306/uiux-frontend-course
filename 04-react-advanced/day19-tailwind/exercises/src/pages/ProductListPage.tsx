// 목록 페이지. 상품 데이터·불러오기 상태·하트 함수는 App에게 props로 받아요.
import clsx from 'clsx';
import { useEffect, useState } from 'react';
import ProductCard from '../components/ProductCard.tsx';
import type { Category, Product } from '../types.ts';

type CategoryFilter = '전체' | Category;

const categories: CategoryFilter[] = ['전체', '상의', '하의', '신발', '가방'];

// ===== Step 6. 조건부 클래스와 Tailwind =====
// 버튼의 "상태(Variant)"마다 바뀌는 class 묶음. Figma 컴포넌트의 Variant 속성과 같은 생각이에요.
// Record<FilterVariant, string> = "selected 와 default 열쇠가 꼭 있고, 값은 글자"
type FilterVariant = 'selected' | 'default';

const filterVariantClasses: Record<FilterVariant, string> = {
  selected: 'border-gray-900 bg-gray-900 text-white',
  default: 'border-gray-300 bg-white hover:bg-gray-100',
};

type ProductListPageProps = {
  products: Product[];
  isLoading: boolean;
  error: string;
  onToggleLike: (id: number) => void;
};

function ProductListPage({ products, isLoading, error, onToggleLike }: ProductListPageProps) {
  const [searchText, setSearchText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('전체');

  useEffect(() => {
    document.title = searchText === '' ? 'MY SHOP' : `"${searchText}" 검색 중 — MY SHOP`;
  }, [searchText]);

  const visibleProducts = products.filter((product) => {
    const matchCategory = selectedCategory === '전체' || product.category === selectedCategory;
    const matchSearch = product.name.includes(searchText.trim());
    return matchCategory && matchSearch;
  });

  let countText = `${visibleProducts.length}개 상품`;
  if (isLoading) {
    countText = '불러오는 중...';
  } else if (error !== '') {
    countText = error;
  }

  const showEmpty = !isLoading && error === '' && visibleProducts.length === 0;

  const firstLiked: Product | null = products.find((product) => product.liked) ?? null;

  return (
    <>
      {/* ===== Step 4. flex로 헤더와 목록 배치하기 ===== */}
      {/* ===== Step 7. 반응형 — sm·md·lg ===== */}
      <div className="px-6 pt-4">
        <input
          className="w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-base sm:w-60"
          type="text"
          placeholder="상품 이름 검색"
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
        />
      </div>

      {/* ===== Step 6. 조건부 클래스와 Tailwind ===== */}
      <nav className="flex flex-wrap gap-2 px-6 pt-4">
        {categories.map((category) => (
          <button
            key={category}
            className={clsx(
              'cursor-pointer rounded-full border px-4 py-2 text-sm',
              filterVariantClasses[category === selectedCategory ? 'selected' : 'default'],
            )}
            type="button"
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </nav>

      {/* ===== Step 4. flex로 헤더와 목록 배치하기 ===== */}
      <p className="mx-6 mt-3 text-sm text-gray-500">{countText}</p>
      <p className="mx-6 mt-3 text-sm text-gray-500">♥ 처음 좋아요한 상품: {firstLiked?.name ?? '아직 없어요'}</p>

      <ul className="flex flex-wrap gap-4 px-6 pt-4 pb-10">
        {visibleProducts.map((product) => (
          <ProductCard key={product.id} product={product} onToggleLike={onToggleLike} />
        ))}
      </ul>

      {showEmpty && <p className="px-6 py-10 text-center text-gray-500">조건에 맞는 상품이 없어요.</p>}
    </>
  );
}

export default ProductListPage;
