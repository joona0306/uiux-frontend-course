// 헤더는 서버 컴포넌트. 지금 주소를 알아야 하는 NavLink 만 클라이언트예요. (Day 24 Step 3)
import Link from 'next/link';
import NavLink from '@/components/NavLink';

export default function Header() {
  return (
    <header className="border-b border-zinc-200 bg-white">
      <nav className="mx-auto flex max-w-3xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-lg font-bold">
          REVIEW
        </Link>
        <ul className="flex gap-6 text-sm">
          <li>
            <NavLink href="/">Home</NavLink>
          </li>
          {/* TODO 1. About 메뉴 */}
          <li>
            <NavLink href="/about">About</NavLink>
          </li>
          <li>
            <NavLink href="/projects">Projects</NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
}
