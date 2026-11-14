// ===== Step 7. 헤더를 컴포넌트로 나누기 =====
// Step 5~6에서 layout.tsx 안에 만들었던 <header>를 이 파일로 옮겼어요.

// ===== Step 6. a를 Link로 바꾸기 =====
// <a href> 대신 <Link href> → 페이지 전체를 새로 받지 않고 바뀐 부분만 바꿔요.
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
