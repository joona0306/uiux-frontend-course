// ===== Step 3. 목록 화면을 페이지 컴포넌트로 옮기기 =====
// Day 16의 App.jsx에 있던 "목록 화면"을 그대로 옮겨 왔어요.
// 상품 데이터와 불러오기 상태, 하트 함수는 App에게 props로 받아요.
import { useEffect, useState } from 'react';
import ProductCard from '../components/ProductCard.jsx';

const categories = ['전체', '상의', '하의', '신발', '가방'];

function ProductListPage({ products, isLoading, error, onToggleLike }) {
  // 검색어·카테고리는 이 페이지에서만 쓰니까 여기에 둬요.
  const [searchText, setSearchText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('전체');

  // 탭 제목도 검색어를 따라가니 함께 옮겨 왔어요. (Day 16)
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
      {/* ===== Step 6. 공통 레이아웃과 Outlet ===== */}
      {/* 제목(MY SHOP)은 Layout으로 옮겼고, 검색창만 여기 남겨요 */}
      <div className="toolbar">
        <input
          className="search"
          type="text"
          placeholder="상품 이름 검색"
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
        />
      </div>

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

      <p className="result-count">{countText}</p>

      <ul className="product-list">
        {visibleProducts.map((product) => (
          <ProductCard key={product.id} product={product} onToggleLike={onToggleLike} />
        ))}
      </ul>

      {showEmpty && <p className="empty">조건에 맞는 상품이 없어요.</p>}
    </>
  );
}

export default ProductListPage;
