// ===== Step 3. 라우트와 레이아웃 뼈대 만들기 =====
import { Link, NavLink, Outlet } from 'react-router';
import type { NavLinkRenderProps } from 'react-router';

function getNavClassName({ isActive }: NavLinkRenderProps) {
  return isActive ? 'font-bold text-gray-900' : 'text-gray-500 hover:text-gray-900';
}

function Layout() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      {/* ===== Step 8. 404 페이지와 반응형 다듬기 ===== */}
      {/* 모바일: 이름 아래에 메뉴 → sm 이상: 한 줄 */}
      <header className="flex flex-col gap-3 border-b border-gray-200 bg-white px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
        <Link className="text-xl font-bold" to="/">
          민지의 포트폴리오
        </Link>
        <nav className="flex gap-5">
          <NavLink className={getNavClassName} to="/">
            Home
          </NavLink>
          <NavLink className={getNavClassName} to="/about">
            About
          </NavLink>
          {/* /projects/cafe-app 에서도 Projects가 active예요 (NavLink 기본 동작) */}
          <NavLink className={getNavClassName} to="/projects">
            Projects
          </NavLink>
        </nav>
      </header>

      <main className="mx-auto max-w-240 px-6 py-10">
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;
