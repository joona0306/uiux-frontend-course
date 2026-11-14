// 목록 페이지. 상품 데이터·불러오기 상태·하트 함수는 App에게 props로 받아요.
import { useEffect, useState } from 'react';
import ProductCard from '../components/ProductCard.jsx';
// ===== Step 6. 목록 페이지에 CSS Modules 적용하기 =====
import styles from './ProductListPage.module.css';

const categories = ['전체', '상의', '하의', '신발', '가방'];

function ProductListPage({ products, isLoading, error, onToggleLike }) {
  const [searchText, setSearchText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('전체');
  // 도전 과제. 목록형 보기인지 기억해요. 처음은 카드형(false)
  const [isListView, setIsListView] = useState(false);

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
      <div className={styles.toolbar}>
        <input
          className={styles.search}
          type="text"
          placeholder="상품 이름 검색"
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
        />
      </div>

      <nav className={styles.filters}>
        {/* 조건부 클래스: 선택된 카테고리면 filterBtn + isActive */}
        {categories.map((category) => (
          <button
            key={category}
            className={
              category === selectedCategory
                ? `${styles.filterBtn} ${styles.isActive}`
                : styles.filterBtn
            }
            type="button"
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </nav>

      {/* 도전 과제. 개수와 보기 전환 버튼을 한 줄에 */}
      <div className={styles.listHeader}>
        <p className={styles.resultCount}>{countText}</p>
        <button
          className={styles.viewBtn}
          type="button"
          onClick={() => setIsListView(!isListView)}
        >
          {isListView ? '카드형으로 보기' : '목록형으로 보기'}
        </button>
      </div>

      {/* 도전 과제. 목록형이면 list + listView (조건부 클래스) */}
      <ul className={isListView ? `${styles.list} ${styles.listView}` : styles.list}>
        {visibleProducts.map((product) => (
          <ProductCard key={product.id} product={product} onToggleLike={onToggleLike} />
        ))}
      </ul>

      {showEmpty && <p className={styles.empty}>조건에 맞는 상품이 없어요.</p>}
    </>
  );
}

export default ProductListPage;
