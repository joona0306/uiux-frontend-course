// ===== Step 5. 클라이언트 컴포넌트 — 좋아요 버튼 =====
// useState·onClick 이 필요하니 클라이언트 컴포넌트. 'use client' 는 import 보다 위에.
'use client';

import { useState } from 'react';

export default function LikeButton({ title }) {
  const [count, setCount] = useState(0);

  function handleClick() {
    setCount(count + 1);
    console.log(`${title} 좋아요:`, count + 1); // 브라우저 콘솔에만 찍혀요
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className="mt-8 cursor-pointer rounded-full border border-red-500 px-4 py-2 text-sm text-red-500 hover:bg-red-50"
    >
      ♥ 좋아요 {count}
    </button>
  );
}
