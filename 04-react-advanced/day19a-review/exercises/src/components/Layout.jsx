// 모든 페이지 위에 같은 머리글.
import { Link, NavLink, Outlet } from 'react-router';

function getNavClassName({ isActive }) {
  return isActive ? 'font-bold text-gray-900' : 'text-gray-500 hover:text-gray-900';
}

// TODO 3-1. App 이 넘겨주는 likedCount 를 props 로 받으세요.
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
          <NavLink className={getNavClassName} to="/about">
            소개
          </NavLink>
          {/* TODO 3-2. /likes 로 가는 NavLink 를 만드세요. 글자는 "찜 2" 처럼 개수까지. className 도 위와 같게. */}
        </nav>
      </header>

      <main className="mx-auto max-w-240 px-6 py-8">
        <Outlet />
      </main>
    </>
  );
}

export default Layout;
