// Day 24 도전 과제 정답 — 좁은 화면용 메뉴
// 열림/닫힘(useState)과 클릭(onClick)이 필요하니 클라이언트 컴포넌트
'use client';

import { useState } from 'react';
import Link from 'next/link';

// 메뉴 하나의 모양: 주소와 글자. 배열 타입은 Menu[]
type Menu = {
  href: string;
  label: string;
};

const menus: Menu[] = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/projects', label: 'Projects' },
];

export default function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    // sm:hidden → 640px 이상에서는 이 컴포넌트 전체가 숨어요
    <div className="sm:hidden">
      <button
        type="button"
        className="rounded-md border border-zinc-300 px-3 py-1 text-sm"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? '닫기' : '메뉴'}
      </button>

      {/* 열려 있을 때만 목록을 그려요 (조건부 렌더링) */}
      {isOpen && (
        <ul className="absolute left-0 right-0 top-full flex flex-col gap-4 border-b border-zinc-200 bg-white px-6 py-4 text-sm">
          {menus.map((menu) => (
            <li key={menu.href}>
              {/* 이동하면 메뉴를 접어요 */}
              <Link href={menu.href} onClick={() => setIsOpen(false)}>
                {menu.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
