'use client';

// 시안 순서: (search) → filters → result-count → product-list
// 상태 3개: 검색어, 고른 카테고리, 좋아요한 상품 id 목록 (Day 16 상품 앱과 같은 사양)
import { useState } from 'react';
import { sendGAEvent } from '@next/third-parties/google';
import ProductCard from '@/components/ProductCard';
import type { Product } from '@/types';

const categories = ['전체', '상의', '하의', '신발', '가방'];

type ProductBrowserProps = {
  products: Product[];
};

export default function ProductBrowser({ products }: ProductBrowserProps) {
  const [keyword, setKeyword] = useState('');
  const [category, setCategory] = useState('전체');
  const [likedIds, setLikedIds] = useState(
    products.filter((product) => product.liked).map((product) => product.id)
  );

  // 보여 줄 목록은 state 로 따로 두지 않고 그때그때 계산해요 (R03 도전 과제와 같은 방식)
  const visibleProducts = products.filter((product) => {
    const matchCategory = category === '전체' || product.category === category;
    const matchKeyword = product.name.includes(keyword.trim());
    return matchCategory && matchKeyword;
  });

  function selectCategory(nextCategory: string) {
    setCategory(nextCategory);
    // GA4 이벤트 (R04) — 버튼 이름만 보내요. 검색어(사람이 친 글)는 개인정보가 섞일 수 있어 보내지 않아요.
    sendGAEvent('event', 'select_category', { category: nextCategory });
  }

  function toggleLike(id: number) {
    setLikedIds(likedIds.includes(id) ? likedIds.filter((likedId) => likedId !== id) : [...likedIds, id]);
  }

  return (
    <div className="flex flex-col gap-md">
      <div className="flex flex-col gap-xs">
        {/* 시안에는 글자 라벨이 없지만, 화면 낭독기용 이름이 필요해서 sr-only 라벨을 붙였어요 */}
        <label htmlFor="search" className="sr-only">
          상품 이름 검색
        </label>
        <input
          id="search"
          type="search"
          value={keyword}
          onChange={(event) => setKeyword(event.target.value)}
          placeholder="상품 이름 검색"
          className="w-full rounded-md border border-border bg-surface px-md py-sm text-body md:max-w-[28rem]"
        />
      </div>

      <div role="group" aria-label="카테고리" className="flex flex-wrap gap-sm">
        {categories.map((name) => {
          const isSelected = name === category;
          return (
            <button
              key={name}
              type="button"
              aria-pressed={isSelected}
              onClick={() => selectCategory(name)}
              className={
                isSelected
                  ? 'min-h-11 rounded-full bg-primary px-md text-label font-bold text-on-primary'
                  : 'min-h-11 rounded-full border border-border bg-surface px-md text-label text-text-muted hover:border-primary'
              }
            >
              {name}
            </button>
          );
        })}
      </div>

      <p role="status" className="text-label text-text">
        {visibleProducts.length}개 상품
      </p>

      {visibleProducts.length === 0 ? (
        <p className="py-lg text-center text-body text-text">조건에 맞는 상품이 없어요.</p>
      ) : (
        // 시안 규칙: 640 미만 1열, 640 이상 2열, 1024 이상 3열 · 간격 md → lg (F06 표)
        <ul className="grid gap-md sm:grid-cols-2 lg:grid-cols-3 lg:gap-lg">
          {visibleProducts.map((product, index) => (
            <li key={product.id}>
              <ProductCard
                product={product}
                liked={likedIds.includes(product.id)}
                onToggleLike={() => toggleLike(product.id)}
                isFirst={index === 0}
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
