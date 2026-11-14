// Day 24 도전 과제 정답 — 넓은 화면 메뉴 + 좁은 화면 메뉴
// Header 는 서버 컴포넌트 그대로. 상태가 필요한 MobileMenu 만 클라이언트 컴포넌트예요.
import Link from 'next/link';
import NavLink from '@/components/NavLink';
import MobileMenu from '@/components/MobileMenu';

export default function Header() {
  return (
    // relative → MobileMenu 의 펼친 목록(absolute)이 헤더 바로 아래에 붙어요
    <header className="relative border-b border-zinc-200 bg-white">
      <nav className="mx-auto flex max-w-3xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-lg font-bold text-brand">
          MINJI
        </Link>
        {/* hidden sm:flex → 좁은 화면에서는 숨기고, 640px 이상에서만 한 줄 메뉴 */}
        <ul className="hidden gap-6 text-sm sm:flex">
          <li>
            <NavLink href="/">Home</NavLink>
          </li>
          <li>
            <NavLink href="/about">About</NavLink>
          </li>
          <li>
            <NavLink href="/projects">Projects</NavLink>
          </li>
        </ul>
        <MobileMenu />
      </nav>
    </header>
  );
}
