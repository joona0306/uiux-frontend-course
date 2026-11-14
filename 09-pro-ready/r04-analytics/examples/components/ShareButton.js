// ===== R03 Step 4. 'use client'를 넣고 다시 빌드하기 =====
'use client';

// ===== R03 Step 5. 직접 고치기 — 비밀 값·window·버튼 =====
import { useState } from 'react';

// 비밀 키 줄은 지웠어요. 쓰지도 않는 값이었고, 비밀 값은 코드에 두지 않아요.
export default function ShareButton() {
  const [message, setMessage] = useState('');

  // window 는 클릭했을 때(브라우저에서만) 읽어요
  async function handleClick() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setMessage('링크를 복사했어요.');
    } catch {
      setMessage('복사하지 못했어요. 주소창의 주소를 직접 복사해 주세요.');
    }
  }

  return (
    <div className="flex items-center gap-sm">
      <button
        type="button"
        onClick={handleClick}
        className="rounded-md bg-primary px-md py-sm text-label font-bold text-on-primary hover:bg-primary-strong"
      >
        링크 복사
      </button>
      <p role="status" className="text-caption text-text">
        {message}
      </p>
    </div>
  );
}
