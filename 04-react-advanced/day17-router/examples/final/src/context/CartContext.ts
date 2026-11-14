// ===== Step 14. CartContext 만들기 =====
// 여러 페이지가 함께 쓰는 "장바구니"를 한곳에 두고, 필요한 컴포넌트가 직접 꺼내 쓰게 해요.
// Figma로 치면 라이브러리의 "공유 스타일" — 어느 화면에서든 같은 값을 가져다 써요.
import { createContext, useContext } from 'react';

// 이 Context로 나눠 줄 값의 모양
export type CartContextValue = {
  cartIds: number[];
  addToCart: (id: number) => void;
};

// 처음값 null: Provider 밖에서는 "값이 없음". 그래서 타입은 CartContextValue | null
export const CartContext = createContext<CartContextValue | null>(null);

// 꺼내 쓰는 훅. null이면(= Provider로 안 감쌌으면) 바로 알려 주고 멈춰요.
// 이 if 아래에서는 TS가 context를 CartContextValue로 알아요(좁히기).
export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart는 CartProvider 안에서만 쓸 수 있어요.');
  }
  return context;
}
