// 목록 페이지. 상품 데이터·불러오기 상태·하트 함수는 App에게 props로 받아요.
import { useEffect, useState } from 'react';
import ProductCard from '../components/ProductCard.jsx';

const categories = ['전체', '상의', '하의', '신발', '가방'];

function ProductListPage({ products, isLoading, error, onToggleLike }) {
  const [searchText, setSearchText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('전체');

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
            className={`cursor-pointer rounded-full border px-4 py-2 text-sm ${
              category === selectedCategory
                ? 'border-gray-900 bg-gray-900 text-white'
                : 'border-gray-300 bg-white hover:bg-gray-100'
            }`}
            type="button"
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </nav>

      {/* ===== Step 4. flex로 헤더와 목록 배치하기 ===== */}
      <p className="mx-6 mt-3 text-sm text-gray-500">{countText}</p>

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
