# Day 24 도전 과제 — 모바일 메뉴 (햄버거 버튼)

휴대폰처럼 좁은 화면에서는 메뉴 세 개가 한 줄에 들어가기 빠듯해요.
**좁은 화면에서는 "메뉴" 버튼만 보이고, 누르면 메뉴 목록이 아래로 펼쳐지게** 만들어 보세요.

## 요구사항
1. 화면 너비가 640px 이상(`sm`)이면 지금처럼 메뉴가 한 줄로 보이고, "메뉴" 버튼은 보이지 않는다.
2. 640px 미만이면 메뉴 목록은 숨고 "메뉴" 버튼만 보인다.
3. "메뉴" 버튼을 누르면 메뉴 목록이 세로로 펼쳐지고, 다시 누르면 접힌다.
4. 펼친 메뉴에서 링크를 눌러 이동하면 메뉴가 접힌다.

## 힌트
- Day 19 Tailwind 반응형: `hidden sm:flex` = "기본은 숨김, sm 이상에서 flex", `sm:hidden` = "sm 이상에서 숨김".
- 열림/닫힘을 기억해야 하니 `useState` → `'use client'` 가 필요한 **새 컴포넌트**(예: `components/MobileMenu.tsx`)로 따로 만드세요.
  `Header.tsx` 전체를 클라이언트 컴포넌트로 바꾸지 않아도 돼요. (필요한 부분만 클라이언트로!)
- 링크를 누를 때 접으려면 `Link`에 `onClick={() => setIsOpen(false)}`를 줄 수 있어요.
- 확인: Chrome 개발자 도구(F12)의 기기 모양 아이콘(Device Toolbar)으로 화면 너비를 줄여 보세요.

정답 예시는 `solutions/components/MobileMenu.tsx`, `solutions/components/Header.tsx`에 있어요.
