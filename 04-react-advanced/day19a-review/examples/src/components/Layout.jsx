// ===== Step 2. 라우트와 레이아웃 =====
// 모든 페이지 위에 같은 머리글. 가운데 <Outlet /> 자리에 주소에 맞는 페이지가 들어와요.
import { Link, NavLink, Outlet } from 'react-router';

// NavLink 가 { isActive } 를 넣어 불러 주는 함수. 바뀌는 class 만 둘 중 하나로 골라요.
function getNavClassName({ isActive }) {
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
