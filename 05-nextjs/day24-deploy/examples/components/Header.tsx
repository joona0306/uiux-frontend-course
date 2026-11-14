// 헤더 자체는 서버 컴포넌트로 두고, 주소를 알아야 하는 NavLink 만 클라이언트 컴포넌트로 만들었어요.
import Link from 'next/link';
// ===== Step 3. 지금 페이지 메뉴 표시하기 =====
import NavLink from '@/components/NavLink';

export default function Header() {
  return (
    <header className="border-b border-zinc-200 bg-white">
      <nav className="mx-auto flex max-w-3xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-lg font-bold text-brand">
          MINJI
        </Link>
        <ul className="flex gap-6 text-sm">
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
      </nav>
    </header>
  );
}
