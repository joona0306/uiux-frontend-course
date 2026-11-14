// 머리글 정답 — 찜 메뉴 추가
import { Link, NavLink, Outlet } from 'react-router';

function getNavClassName({ isActive }) {
  return isActive ? 'font-bold text-gray-900' : 'text-gray-500 hover:text-gray-900';
}

function Layout({ likedCount }) {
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
          <NavLink className={getNavClassName} to="/about">
            소개
          </NavLink>
          {/* TODO 3. 찜 메뉴 — 지금 몇 개인지 함께 */}
          <NavLink className={getNavClassName} to="/likes">
            찜 {likedCount}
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
