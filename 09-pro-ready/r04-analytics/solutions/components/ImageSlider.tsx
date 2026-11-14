// ===== R01 Step 8. 지금 몇 번째 사진인지 state로 기억하기 =====
'use client';

import { useState } from 'react';
import type { KeyboardEvent } from 'react';
import Image from 'next/image';
import type { Item } from '@/types';
// R04 도전 과제 — 슬라이드 넘김 이벤트
import { sendGAEvent } from '@next/third-parties/google';

type ImageSliderProps = {
  slides: Item[];
};

export default function ImageSlider({ slides }: ImageSliderProps) {
  const [index, setIndex] = useState(0);
  const current = slides[index];

  // 마지막에서 '다음'을 누르면 처음으로, 처음에서 '이전'을 누르면 마지막으로
  function showPrev() {
    const nextIndex = index === 0 ? slides.length - 1 : index - 1;
    setIndex(nextIndex);
    // current 는 바뀌기 "전" 슬라이드라서, 새 번호로 이름을 찾아요
    sendGAEvent('event', 'change_slide', { direction: 'prev', slide_title: slides[nextIndex].title });
  }
  function showNext() {
    const nextIndex = index === slides.length - 1 ? 0 : index + 1;
    setIndex(nextIndex);
    sendGAEvent('event', 'change_slide', { direction: 'next', slide_title: slides[nextIndex].title });
  }

  // ===== R01 Step 10. 화살표 키로도 넘기기 =====
  // React 의 KeyboardEvent<HTMLElement> → JSX 요소(<section>)에 단 키 이벤트
  function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.key === 'ArrowLeft') showPrev();
    if (event.key === 'ArrowRight') showNext();
  }

  // ===== R01 Step 9. 화면 낭독기에게 알려 주기 =====
  return (
    <section
      aria-roledescription="carousel"
      aria-label="추천 장소"
      onKeyDown={handleKeyDown}
      className="overflow-hidden rounded-lg border border-border bg-surface"
    >
      <div aria-live="polite">
        <div role="group" aria-roledescription="slide" aria-label={current.title}>
          <Image
            src={current.image}
            alt={current.title}
            width={800}
            height={450}
            // ===== R02 Step 4. 첫 화면의 큰 사진 먼저 받기 =====
            // 첫 화면에서 가장 큰 그림(LCP)이라 미루지 말고(eager) 먼저(high) 받아요
            loading="eager"
            fetchPriority="high"
            // ===== R02 Step 5. 실제 보이는 크기 알려 주기(sizes) =====
            // 슬라이드는 최대 672px(max-w-2xl), 그보다 좁은 화면에서는 화면 폭 가득
            sizes="(min-width: 704px) 672px, 100vw"
            className="aspect-video w-full object-cover"
          />
          <p className="px-md pt-md text-title font-bold">{current.title}</p>
        </div>
      </div>

      <div className="flex items-center justify-between p-md">
        <button
          type="button"
          onClick={showPrev}
          aria-label="이전 사진"
          className="rounded-full border border-border px-md py-xs text-label"
        >
          ←
        </button>
        <p className="text-caption text-text-muted">
          {index + 1} / {slides.length}
        </p>
        <button
          type="button"
          onClick={showNext}
          aria-label="다음 사진"
          className="rounded-full border border-border px-md py-xs text-label"
        >
          →
        </button>
      </div>
    </section>
  );
}
