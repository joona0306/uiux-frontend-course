// R04 기본 과제 — "링크 복사"에 성공했을 때 GA4 이벤트 보내기
// R03에서 고친 ShareButton 이에요. pro-ready/components/ShareButton.tsx 를 열고 TODO 1~3 을 그 파일에 직접 넣으세요.
// (이 파일을 통째로 덮어써도 되지만, 내 R03 파일과 비교하며 넣는 게 더 좋아요)
'use client';

import { useState } from 'react';
// TODO 1. @next/third-parties/google 에서 sendGAEvent 를 불러오세요.

export default function ShareButton() {
  const [message, setMessage] = useState('');

  async function handleClick() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setMessage('링크를 복사했어요.');
      // TODO 2. 복사에 "성공했을 때만" 이벤트를 보내세요.
      //   이벤트 이름: copy_link
      //   매개변수: { page_path: window.location.pathname }   ← 주소의 경로 부분만 (예: '/items/1')
      // TODO 3. 위 매개변수에 이메일·이름 같은 개인정보가 들어갈 수 있을까요? 아래 줄에 주석으로 답을 적으세요.
      //   답:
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
