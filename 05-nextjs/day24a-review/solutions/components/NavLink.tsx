// ===== Step 2. 레이아웃과 지금 메뉴 표시 =====
// usePathname 은 브라우저에서만 알 수 있는 지금 주소 → 클라이언트 컴포넌트 ('use client' 는 맨 위 코드 줄)
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';

type NavLinkProps = {
  href: string;
  children: ReactNode;
};

export default function NavLink({ href, children }: NavLinkProps) {
  const pathname = usePathname();
  // 홈은 정확히 같을 때만, 나머지는 그 주소로 시작하면 켜기
  const isActive = href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <Link href={href} className={isActive ? 'font-bold text-blue-600' : 'text-zinc-600 hover:text-blue-600'}>
      {children}
    </Link>
  );
}
