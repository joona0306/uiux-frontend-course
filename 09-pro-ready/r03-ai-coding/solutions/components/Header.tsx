import Link from 'next/link';
import CartCount from '@/components/CartCount';
import MobileMenu from '@/components/MobileMenu';

// 메뉴 목록. 페이지를 추가하면 여기에 한 줄 추가합니다.
const navItems = [
  { href: '/', label: '홈' },
  { href: '/items', label: '목록' },
];

// ===== R01 Step 4. 헤더에 모바일 메뉴 연결하기 =====
// Header 는 서버 컴포넌트 그대로. 상태가 필요한 MobileMenu 만 클라이언트 컴포넌트예요.
export default function Header() {
  return (
    // relative → MobileMenu 의 펼친 목록(absolute)이 헤더 바로 아래에 붙어요
    <header className="relative border-b border-border bg-surface">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-md py-md">
        <Link href="/" className="text-title font-bold">
          팀 로고
        </Link>
        <div className="flex items-center gap-lg">
          {/* 넓은 화면(640px 이상)용 한 줄 메뉴 */}
          <nav aria-label="주 메뉴" className="hidden sm:block">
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
          {/* 담은 개수 — 스타터에 있던 그대로 */}
          <CartCount />
          {/* 좁은 화면용 메뉴 — 메뉴 목록을 props 로 넘겨요 */}
          <nav aria-label="모바일 메뉴" className="sm:hidden">
            <MobileMenu items={navItems} />
          </nav>
        </div>
      </div>
    </header>
  );
}
