// R03 도전 과제 정답 — 카테고리 필터 (AI 초안을 검증·수정한 결과)
// 고른 카테고리 하나만 state 로 두고, 보여 줄 목록은 그때그때 계산해요.
// (AI 초안은 거른 목록을 useEffect 로 또 다른 state 에 담았는데, 계산만으로 충분해서 고쳤어요)
'use client';

import { useState } from 'react';
import Card from '@/components/Card';
import type { Item } from '@/types';

type CategoryFilterProps = {
  items: Item[];
};

export default function CategoryFilter({ items }: CategoryFilterProps) {
  const [selected, setSelected] = useState('전체');

  // Set: 겹치는 값을 하나로 줄여 주는 상자 → ['전체', '산책', '카페', '행사', '전시']
  const categories = ['전체', ...new Set(items.map((item) => item.category))];
  const visibleItems =
    selected === '전체' ? items : items.filter((item) => item.category === selected);

  return (
    <div className="flex flex-col gap-lg">
      <div className="flex flex-wrap gap-sm" aria-label="카테고리" role="group">
        {categories.map((category) => {
          const isSelected = category === selected;
          return (
            <button
              key={category}
              type="button"
              // aria-pressed: 눌린(켜진) 상태인 토글 버튼이라고 알려 줘요
              aria-pressed={isSelected}
              onClick={() => setSelected(category)}
              className={
                isSelected
                  ? 'rounded-full bg-primary px-md py-xs text-label font-bold text-on-primary'
                  : 'rounded-full border border-border bg-surface px-md py-xs text-label text-text-muted hover:border-primary'
              }
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* role="status" → 개수가 바뀌면 화면 낭독기가 읽어요 */}
      <p role="status" className="text-body text-text">
        {visibleItems.length}곳
      </p>

      <ul className="grid gap-lg sm:grid-cols-2 lg:grid-cols-3">
        {visibleItems.map((item) => (
          <li key={item.id}>
            <Card
              href={`/items/${item.id}`}
              image={item.image}
              title={item.title}
              description={item.summary}
              tag={item.category}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
