// 모든 페이지에 똑같이 보이는 머리글(header)과 Outlet.
import { Link, NavLink, Outlet } from 'react-router';
import type { NavLinkRenderProps } from 'react-router';
import { useCart } from '../context/CartContext.ts';

// ===== Step 4. flex로 헤더와 목록 배치하기 =====
// ===== Step 5. hover로 움직임 주기 =====
// 지금 페이지면 진하고 굵게, 아니면 회색 + 마우스를 올리면 진하게
function getNavClassName({ isActive }: NavLinkRenderProps) {
  return isActive ? 'font-bold text-gray-900' : 'text-gray-500 hover:text-gray-900';
}

function Layout() {
  const { cartIds } = useCart();

  return (
    <>
      {/* ===== Step 4. flex로 헤더와 목록 배치하기 ===== */}
      {/* ===== Step 7. 반응형 — sm·md·lg ===== */}
      {/* 모바일: 위아래로 쌓기(flex-col) → 640px 이상(sm): 가로로 양 끝 정렬 */}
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
          <span className="text-[15px] text-gray-900">장바구니 {cartIds.length}</span>
        </nav>
      </header>

      <main>
        <Outlet />
      </main>
    </>
  );
}

export default Layout;
