// ===== R01 Step 1. 메뉴 버튼과 열림 상태 =====
'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

// 메뉴 한 줄의 모양: { href: '/items', label: '목록' }
type NavItem = {
  href: string;
  label: string;
};

type MobileMenuProps = {
  items: NavItem[];
};

export default function MobileMenu({ items }: MobileMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  // ===== R01 Step 3. Esc로 닫고 버튼으로 포커스 돌려주기 =====
  // <HTMLButtonElement> → 이 상자에는 <button> 요소가 들어가요. 처음엔 비어 있어서 null
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return; // 닫혀 있을 때는 키를 들을 필요가 없어요

    // KeyboardEvent → 키보드 이벤트. event.key 에 누른 키 이름이 들어 있어요
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsOpen(false);
        buttonRef.current?.focus(); // 포커스를 메뉴 버튼으로 돌려줘요 (?. → 비어 있으면 건너뛰어요)
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  return (
    <div>
      <button
        ref={buttonRef}
        type="button"
        className="rounded-md border border-border px-sm py-xs text-label"
        aria-expanded={isOpen}
        aria-controls="mobile-menu"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? '닫기' : '메뉴'}
      </button>

      {/* ===== R01 Step 2. 펼쳐지는 메뉴 목록 ===== */}
      {/* 닫혀 있어도 목록은 그려 두고 hidden 으로 숨겨요.
          aria-controls 가 가리키는 id 가 늘 페이지에 있게요 (HTML 검사기) */}
      <ul
        id="mobile-menu"
        hidden={!isOpen}
        className="absolute inset-x-0 top-full flex flex-col gap-md border-b border-border bg-surface px-md py-md"
      >
        {items.map((item) => (
          <li key={item.href}>
            <Link href={item.href} className="block text-body" onClick={() => setIsOpen(false)}>
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
