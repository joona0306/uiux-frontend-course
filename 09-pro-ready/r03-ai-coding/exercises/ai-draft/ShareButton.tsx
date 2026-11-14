// AI 가 만들어 준 코드 (초안) — 그대로 쓰면 안 돼요!
// 질문: "Next.js 상세 페이지에 지금 주소를 복사하는 공유 버튼 컴포넌트를 TypeScript로 만들어 줘"
import { useState } from 'react';

const API_KEY = 'sk-test-1234567890abcdef'; // 공유 횟수 통계용 키

export default function ShareButton(props: any) {
  const [message, setMessage] = useState(null);
  const url = window.location.href;
  const title = document.querySelector('h1')!.textContent;

  function handleClick() {
    navigator.clipboard.writeText(`${title as string} ${url}`);
    setMessage('복사 완료!');
    // @ts-ignore
    document.getElementById('share-count').textContent = '1';
    props.onCopy(url);
  }

  return (
    <div
      onClick={handleClick}
      className="cursor-pointer rounded-md bg-[#2563eb] px-4 py-2 text-white"
    >
      {message ?? '링크 복사'}
    </div>
  );
}
