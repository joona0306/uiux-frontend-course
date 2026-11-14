// ===== Step 6. 공통 레이아웃과 Outlet =====
// 모든 페이지에 똑같이 보이는 머리글(header)을 한 곳에 모았어요.
// Figma로 치면 "모든 화면에 들어가는 헤더 컴포넌트가 있는 틀 프레임"이에요.
import { Link, NavLink, Outlet } from 'react-router';
import { useCart } from '../context/CartContext.ts';

function Layout() {
  // ===== Step 15. Provider로 감싸고 props 걷어 내기 =====
  // props로 받지 않고 Context에서 바로 꺼내요.
  const { cartIds } = useCart();

  return (
    <>
      <header className="header">
        <h1>
          <Link to="/">MY SHOP</Link>
        </h1>

        {/* ===== Step 7. NavLink로 현재 메뉴 표시하기 ===== */}
        {/* NavLink는 지금 주소와 같으면 스스로 class="active"를 붙여요 */}
        <nav className="site-nav">
          <NavLink to="/">상품</NavLink>
          <NavLink to="/about">소개</NavLink>
          {/* ===== Step 13. 장바구니 개수를 props로 내려 보기 ===== */}
          <span className="cart-count">장바구니 {cartIds.length}</span>
        </nav>
      </header>

      <main>
        {/* 주소에 맞는 페이지가 이 자리에 들어와요 */}
        <Outlet />
      </main>
    </>
  );
}

export default Layout;
