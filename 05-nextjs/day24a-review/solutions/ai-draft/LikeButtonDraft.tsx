// AI 초안을 고친 정답
'use client'; // 고침 3: useState·onClick 을 쓰니 클라이언트 컴포넌트 (import 보다 위에)

import { useState } from 'react';

type LikeButtonProps = {
  title: string;
};

export default function LikeButtonDraft({ title }: LikeButtonProps) {
  const [count, setCount] = useState(0);

  return (
    <button
      type="button"
      onClick={() => setCount(count + 1)}
      className="mt-8 cursor-pointer rounded-full border border-red-500 px-4 py-2 text-sm text-red-500"
    >
      ♥ {title} 좋아요 {count}
    </button>
  );
}
