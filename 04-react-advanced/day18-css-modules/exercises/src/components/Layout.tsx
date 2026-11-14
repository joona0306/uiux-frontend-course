// 모든 페이지에 똑같이 보이는 머리글(header)과 Outlet.
import { Link, NavLink, Outlet } from 'react-router';
import type { NavLinkRenderProps } from 'react-router';
// ===== Step 7. NavLink에 CSS Modules 적용하기 =====
import styles from './Layout.module.css';
import { useCart } from '../context/CartContext.ts';

// NavLink의 className에는 함수를 줄 수 있어요.
// React Router가 { isActive: true/false } 를 넣어 불러 주면, 우리가 class 문자열을 돌려줘요.
function getNavClassName({ isActive }: NavLinkRenderProps) {
  return isActive ? `${styles.navLink} ${styles.active}` : styles.navLink;
}

function Layout() {
  const { cartIds } = useCart();

  return (
    <>
      <header className={styles.header}>
        <h1 className={styles.logo}>
          <Link to="/">MY SHOP</Link>
        </h1>

        <nav className={styles.nav}>
          <NavLink className={getNavClassName} to="/">
            상품
          </NavLink>
          <NavLink className={getNavClassName} to="/about">
            소개
          </NavLink>
          <span className={styles.cartCount}>장바구니 {cartIds.length}</span>
        </nav>
      </header>

      <main>
        <Outlet />
      </main>
    </>
  );
}

export default Layout;
