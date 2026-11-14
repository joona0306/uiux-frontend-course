import Link from 'next/link';
import MobileMenu from '@/components/MobileMenu';

// 시안 header: MY SHOP 로고 · 검색창 · 장바구니 0
// 이 예시는 로고 + 메뉴만 두었어요. 검색창은 상품 목록과 state 를 나눠 써야 해서 ProductBrowser 안으로,
// 장바구니는 여러 화면이 같이 쓰는 상태라 이번 범위에서 뺐어요. (README "시안과 다른 점")
const navItems = [
  { href: '/', label: '전체 상품' },
  { href: '/privacy', label: '개인정보 처리방침' },
];

export default function Header() {
  return (
    <header className="relative border-b border-border bg-surface">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-md py-md lg:px-lg">
        <Link href="/" className="text-title font-bold">
          MY SHOP
        </Link>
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
        <nav aria-label="모바일 메뉴" className="sm:hidden">
          <MobileMenu items={navItems} />
        </nav>
      </div>
    </header>
  );
}
