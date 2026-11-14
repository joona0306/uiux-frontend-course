// 모든 페이지 위에 같은 머리글
import { Link, NavLink, Outlet } from 'react-router';
import type { NavLinkRenderProps } from 'react-router';

function getNavClassName({ isActive }: NavLinkRenderProps) {
  return isActive ? 'font-bold text-gray-900' : 'text-gray-500 hover:text-gray-900';
}

function Layout() {
  return (
    <>
      <header className="flex flex-col gap-3 border-b border-gray-200 bg-white px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-bold">
          <Link to="/">MY SHOP</Link>
        </h1>
        <nav className="flex gap-5">
          <NavLink className={getNavClassName} to="/">
            상품
          </NavLink>
          {/* 버그 8 고침: 앱 안 이동은 <a href> 가 아니라 NavLink — 페이지를 새로 불러오지 않아 찜이 남아요 */}
          <NavLink className={getNavClassName} to="/about">
            소개
          </NavLink>
        </nav>
      </header>

      <main className="mx-auto max-w-240 px-6 py-8">
        <Outlet />
      </main>
    </>
  );
}

export default Layout;
