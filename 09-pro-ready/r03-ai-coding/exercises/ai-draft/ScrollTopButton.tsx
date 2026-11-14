// AI 가 만들어 준 코드 (초안) — R03 기본 과제
// 질문: "페이지 맨 위로 가는 버튼 컴포넌트 만들어 줘. 스크롤을 많이 내렸을 때만 보이게."
// 할 일: 읽고 → 문제인 줄 옆에 "// 문제: 이유" 주석 → pro-ready/components/ScrollTopButton.tsx 로 복사해 고치기
//
// TODO 1. 서버/클라이언트 — 이 파일에 꼭 필요한 첫 줄이 빠졌어요.
// TODO 2. 서버에서 그릴 때(빌드) 없는 것을 컴포넌트 본문에서 쓰는 줄이 있어요.
//         (힌트: 스크롤 위치는 브라우저에서만 알 수 있어요. useEffect 안에서 읽고, scroll 이벤트로 갱신하세요)
// TODO 3. 키보드로 누를 수 없는 요소가 있어요.
// TODO 4. 팀 토큰을 안 쓴 클래스가 있어요. (tokens.css: bg-primary, text-on-primary, p-sm, rounded-full ...)
// TODO 5. 타입 검사를 꺼 버린 곳(any)이 있어요. npm run lint 가 알려 줘요. 쓰지 않는 값이면 지우세요.
import { useState } from 'react';

export default function ScrollTopButton() {
  const [visible, setVisible] = useState(window.scrollY > 400);

  function handleClick(event: any) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <span
      onClick={handleClick}
      className="fixed bottom-6 right-6 cursor-pointer rounded-full bg-[#2563eb] p-3 text-white"
    >
      ↑ 맨 위로
    </span>
  );
}
