// ===== Step 5. 좋아요 버튼을 클라이언트 컴포넌트로 =====
// useState·onClick 처럼 "사용자와 주고받는" 기능은 브라우저에서 돌아야 해요.
// 파일 맨 첫 줄에 'use client' → 이 파일은 클라이언트 컴포넌트
'use client';

import { useState } from 'react';

export default function LikeButton({ initialLiked }) {
  const [liked, setLiked] = useState(initialLiked);

  function handleClick() {
    setLiked(!liked);
    // 클라이언트 컴포넌트의 클릭 처리 안 console.log 는 브라우저 콘솔(F12)에 찍혀요
    console.log('좋아요 상태:', !liked);
  }

  return (
    <button className="like-btn" type="button" aria-label="좋아요" onClick={handleClick}>
      {liked ? '♥' : '♡'}
    </button>
  );
}
