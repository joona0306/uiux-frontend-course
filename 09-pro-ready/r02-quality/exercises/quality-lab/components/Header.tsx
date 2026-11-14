import Link from 'next/link';

// 연습용 헤더 — 이 파일은 문제 없어요.
export default function Header() {
  return (
    <header className="border-b border-border bg-surface">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-md py-md">
        <Link href="/" className="text-title font-bold">
          동네 플리마켓
        </Link>
        <nav aria-label="주 메뉴">
          <ul className="flex gap-lg">
            <li>
              <Link href="/" className="text-body text-text hover:text-primary">
                소개
              </Link>
            </li>
            <li>
              <Link href="/apply" className="text-body text-text hover:text-primary">
                신청
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
