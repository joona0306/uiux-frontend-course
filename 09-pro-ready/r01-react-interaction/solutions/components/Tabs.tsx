// R01 도전 과제 정답 — 접근성 있는 탭
// 참고: WAI-ARIA Authoring Practices "Tabs Pattern" (https://www.w3.org/WAI/ARIA/apg/patterns/tabs/)
'use client';

import { useState } from 'react';
import type { KeyboardEvent } from 'react';

// 탭 하나의 모양: { id: 'intro', label: '소개', content: '...' }
type Tab = {
  id: string;
  label: string;
  content: string;
};

type TabsProps = {
  tabs: Tab[];
};

export default function Tabs({ tabs }: TabsProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);

  // 탭을 고르고, 키보드 포커스도 그 탭으로 옮겨요
  function selectTab(nextIndex: number) {
    setSelectedIndex(nextIndex);
    // getElementById 는 못 찾으면 null 을 돌려줘요 → ?. 로 "있을 때만" focus()
    document.getElementById(`tab-${tabs[nextIndex].id}`)?.focus();
  }

  // ← → 로 옆 탭, Home/End 로 처음/끝 탭 (끝에서 다음은 처음으로)
  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    const last = tabs.length - 1;
    if (event.key === 'ArrowRight') selectTab(selectedIndex === last ? 0 : selectedIndex + 1);
    if (event.key === 'ArrowLeft') selectTab(selectedIndex === 0 ? last : selectedIndex - 1);
    if (event.key === 'Home') selectTab(0);
    if (event.key === 'End') selectTab(last);
  }

  return (
    <div>
      {/* role="tablist" → "이건 탭 묶음이에요" */}
      <div role="tablist" aria-label="장소 정보" className="flex gap-xs border-b border-border">
        {tabs.map((tab, index) => {
          const isSelected = index === selectedIndex;
          return (
            <button
              key={tab.id}
              id={`tab-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={`panel-${tab.id}`}
              // 고른 탭만 Tab 키로 들어올 수 있게(0), 나머지는 화살표로만(-1)
              tabIndex={isSelected ? 0 : -1}
              onClick={() => setSelectedIndex(index)}
              onKeyDown={handleKeyDown}
              className={
                isSelected
                  ? 'border-b-2 border-primary px-md py-sm text-label font-bold text-primary'
                  : 'px-md py-sm text-label text-text'
              }
            >
              {tab.label}
            </button>
          );
        })}
      </div>
      {/* 패널은 모두 그려 두고, 고르지 않은 것은 hidden 으로 숨겨요.
          탭마다 aria-controls 가 가리키는 패널이 늘 페이지에 있어야 해서예요 (HTML 검사기) */}
      {tabs.map((tab, index) => (
        <div
          key={tab.id}
          id={`panel-${tab.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${tab.id}`}
          tabIndex={0}
          hidden={index !== selectedIndex}
          className="py-md text-body"
        >
          {tab.content}
        </div>
      ))}
    </div>
  );
}
