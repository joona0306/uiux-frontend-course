// Day 21 기본 과제 — 헤더 메뉴에 Contact 추가하기
// 덮어쓰지 말고 옆에 열어 두세요. TODO 4 자리를 보고 내 components/Header.tsx 의 같은 자리에 코드를 추가해요.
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
          {/* TODO 4. 여기에 <li> 를 하나 더 만들고, /contact 로 가는 Link(글자: Contact)를 넣으세요. */}

        </ul>
      </nav>
    </header>
  );
}
