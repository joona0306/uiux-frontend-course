// Day 21 기본 과제 정답 — 헤더 메뉴
// 헤더는 layout.tsx 에서 한 번만 불러 쓰기 때문에, 메뉴를 여기서 한 번 고치면 모든 페이지에 반영돼요.
import Link from 'next/link';

export default function Header() {
  return (
    <header className="border-b border-zinc-200 bg-white">
      <nav className="mx-auto flex max-w-3xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-lg font-bold">
          MINJI
        </Link>
        <ul className="flex gap-6 text-sm">
          <li>
            <Link href="/" className="hover:text-blue-600">Home</Link>
          </li>
          <li>
            <Link href="/about" className="hover:text-blue-600">About</Link>
          </li>
          <li>
            <Link href="/projects" className="hover:text-blue-600">Projects</Link>
          </li>
          {/* TODO 4. 사이트 안에서 이동하므로 <a> 가 아니라 Link */}
          <li>
            <Link href="/contact" className="hover:text-blue-600">Contact</Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
