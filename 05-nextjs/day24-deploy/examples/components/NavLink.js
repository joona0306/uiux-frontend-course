// ===== Step 3. 지금 페이지 메뉴 표시하기 =====
// React Router 의 NavLink 처럼 "지금 보고 있는 페이지" 메뉴에 다른 스타일을 줘요.
// 지금 주소(usePathname)는 브라우저에서만 알 수 있어서 클라이언트 컴포넌트예요.
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function NavLink({ href, children }) {
  const pathname = usePathname(); // 예) '/projects/cafe-app'

  // 홈('/')은 정확히 같을 때만, 나머지는 그 주소로 "시작"하면 켜기
  // (그래야 /projects/cafe-app 에서도 Projects 메뉴가 켜져요)
  const isActive = href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <Link
      href={href}
      className={isActive ? 'font-bold text-brand' : 'text-zinc-600 hover:text-brand'}
    >
      {children}
    </Link>
  );
}
