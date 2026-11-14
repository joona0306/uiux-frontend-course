// Day 23 기본 과제(검색) + 도전 과제(좋아요만 보기) 정답
// state 이름은 Day 08·16 과 같게: searchText, selectedCategory, onlyLiked
'use client';

import { useState } from 'react';
import ProductCard from '@/components/ProductCard';

const categories = ['전체', '상의', '하의', '신발', '가방'];

export default function ProductBrowser({ products }) {
  const [selectedCategory, setSelectedCategory] = useState('전체');
  // TODO 1. 입력창 글자는 바뀌는 값 → state
  const [searchText, setSearchText] = useState('');

  // 도전 과제: 좋아요 상태를 카드 안이 아니라 "목록을 거르는 곳"으로 끌어올렸어요.
  // 처음 값은 데이터의 liked 가 true 인 상품들의 id
  const [likedIds, setLikedIds] = useState(
    products.filter((product) => product.liked).map((product) => product.id)
  );
  const [onlyLiked, setOnlyLiked] = useState(false);

  function handleToggleLike(id) {
    if (likedIds.includes(id)) {
      setLikedIds(likedIds.filter((likedId) => likedId !== id)); // 있으면 빼기
    } else {
      setLikedIds([...likedIds, id]); // 없으면 더하기 (새 배열로 바꿔야 화면이 다시 그려져요)
    }
  }

  // TODO 2. 조건 세 개를 모두 통과한 상품만 남겨요 (Day 16 과 같은 모양)
  //   검색어는 입력창 state 에는 그대로 두고(빈칸도 칠 수 있게), 거를 때만 trim()
  const visibleProducts = products.filter((product) => {
    const matchCategory = selectedCategory === '전체' || product.category === selectedCategory;
    const matchSearch = product.name.includes(searchText.trim());
    const matchLiked = !onlyLiked || likedIds.includes(product.id); // 도전 과제
    return matchCategory && matchSearch && matchLiked;
  });

  return (
    <>
      <header className="header">
        <h1>MY SHOP</h1>
        {/* TODO 3. value + onChange = 제어 컴포넌트: 화면의 글자와 state 가 늘 같아요 */}
        <input
          className="search"
          type="text"
          placeholder="상품 이름 검색"
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
        />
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
        {/* 도전 과제: 카테고리와 따로 켜고 끄는 버튼 */}
        <button
          className={onlyLiked ? 'filter-btn is-active' : 'filter-btn'}
          type="button"
          onClick={() => setOnlyLiked(!onlyLiked)}
        >
          ♥ 좋아요만
        </button>
      </nav>

      <p className="result-count">{visibleProducts.length}개 상품</p>

      <ul className="product-list">
        {visibleProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            liked={likedIds.includes(product.id)}
            onToggleLike={() => handleToggleLike(product.id)}
          />
        ))}
      </ul>

      {visibleProducts.length === 0 && (
        <p className="empty">조건에 맞는 상품이 없어요.</p>
      )}
    </>
  );
}
