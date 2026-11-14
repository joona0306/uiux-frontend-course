import Link from 'next/link';
import CartCount from '@/components/CartCount';

// 메뉴 목록. 페이지를 추가하면 여기에 한 줄 추가합니다.
// TODO(팀): 시안의 메뉴 이름과 주소로 바꾸세요.
const navItems = [
  { href: '/', label: '홈' },
  { href: '/items', label: '목록' },
];

// 모든 페이지 위에 보이는 공통 헤더 (app/layout.tsx 에서 한 번만 사용)
export default function Header() {
  return (
    <header className="border-b border-border bg-surface">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-md py-md">
        <Link href="/" className="text-title font-bold">
          팀 로고
        </Link>
        <div className="flex items-center gap-lg">
          <nav>
            <ul className="flex gap-lg">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-body text-text-muted hover:text-primary">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <CartCount />
        </div>
      </div>
    </header>
  );
}
