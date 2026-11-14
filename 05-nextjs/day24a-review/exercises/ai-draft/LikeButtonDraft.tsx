// AI 가 만들어 준 코드 (초안) — 그대로 쓰면 안 돼요!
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
