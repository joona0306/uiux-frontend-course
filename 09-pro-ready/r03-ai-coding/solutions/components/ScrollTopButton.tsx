// R03 기본 과제 정답 — AI 초안을 검증하고 고친 "맨 위로" 버튼
// TODO 1. 상태(useState)와 이벤트가 있으니 클라이언트 컴포넌트
'use client';

import { useEffect, useState } from 'react';

export default function ScrollTopButton() {
  // TODO 2. 처음 값은 false. window.scrollY 는 서버(빌드)에 없어서 본문에서 읽으면
  //         "ReferenceError: window is not defined" 가 나요. 스크롤 위치는 useEffect 안에서만.
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setVisible(window.scrollY > 400);
    }
    window.addEventListener('scroll', handleScroll);
    // 정리 함수 — 컴포넌트가 사라지면 듣기를 멈춰요 (Day 16)
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // TODO 5. 초안의 handleClick(event: any) — any 는 타입 검사를 꺼요(ESLint no-explicit-any).
  //         게다가 event 를 쓰지도 않아서(no-unused-vars) 매개변수를 지웠어요.
  function scrollToTop() {
    // 움직임 줄이기 설정(prefers-reduced-motion)을 켠 사람에게는 부드러운 스크롤 대신 바로 이동
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  }

  if (!visible) return null;

  return (
    // TODO 3. <span onClick> → <button type="button"> : Tab 으로 가고 Enter/Space 로 눌려요
    // TODO 4. bg-[#2563eb] p-3 text-white → 토큰 클래스 bg-primary p-sm text-on-primary
    <button
      type="button"
      onClick={scrollToTop}
      className="fixed bottom-lg right-lg rounded-full bg-primary p-sm text-label font-bold text-on-primary shadow-md hover:bg-primary-strong"
    >
      ↑ 맨 위로
    </button>
  );
}
