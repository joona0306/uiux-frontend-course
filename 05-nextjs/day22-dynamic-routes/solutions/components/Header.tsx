// (Day 21에서 만든 파일 — 오늘은 바뀌지 않았어요)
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
        </ul>
      </nav>
    </header>
  );
}
