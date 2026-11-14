// AI 가 만들어 준 코드 (초안) — 그대로 쓰면 안 돼요!
// 질문: "Next.js 상세 페이지에 지금 주소를 복사하는 공유 버튼 컴포넌트 만들어 줘"
import { useState } from 'react';

const API_KEY = 'sk-test-1234567890abcdef'; // 공유 횟수 통계용 키

export default function ShareButton() {
  const [copied, setCopied] = useState(false);
  const url = window.location.href;

  function handleClick() {
    navigator.clipboard.writeText(url);
    setCopied(true);
  }

  return (
    <div
      onClick={handleClick}
      className="cursor-pointer rounded-md bg-[#2563eb] px-4 py-2 text-white"
    >
      {copied ? '복사 완료!' : '링크 복사'}
    </div>
  );
}
