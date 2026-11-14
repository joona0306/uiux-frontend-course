// ===== Step 14. CartContext 만들기 =====
// 장바구니 state를 가지고, 안쪽(children) 모든 컴포넌트에 값을 나눠 주는 컴포넌트예요.
// (컴포넌트 파일과 훅 파일을 나눈 이유: 저장할 때 화면만 바로 바뀌는 Fast Refresh가 잘 동작하게)
import { useState } from 'react';
import type { ReactNode } from 'react';
import { CartContext } from './CartContext.ts';

type CartProviderProps = {
  children: ReactNode;
};

function CartProvider({ children }: CartProviderProps) {
  const [cartIds, setCartIds] = useState<number[]>([]);

  function addToCart(id: number) {
    setCartIds([...cartIds, id]);
  }

  return <CartContext value={{ cartIds, addToCart }}>{children}</CartContext>;
}

export default CartProvider;
