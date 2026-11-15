// 여러 페이지·컴포넌트가 함께 쓰는 "담은 항목"을 한곳에 두는 Context 예시예요. (Day 17·23과 같은 모양)
// 전역 값이 필요 없는 팀은 context/ 폴더와 CartCount·AddToCartButton 을 지워도 돼요.
// 값이 한 화면 안에서만 쓰이면 useState 로, 공유할 화면 상태(필터 등)는 주소(?category=)로 충분해요.
import { createContext, useContext } from 'react';

// 이 Context로 나눠 줄 값의 모양
export type CartContextValue = {
  cartIds: number[]; // 담은 항목의 id 들 (Item.id)
  addToCart: (id: number) => void;
};

// 처음값 null: Provider 밖에서는 "값이 없음". 그래서 타입은 CartContextValue | null
export const CartContext = createContext<CartContextValue | null>(null);

// 꺼내 쓰는 훅. null이면(= Provider로 안 감쌌으면) 바로 알려 주고 멈춰요.
export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart는 CartProvider 안에서만 쓸 수 있어요.');
  }
  return context;
}
