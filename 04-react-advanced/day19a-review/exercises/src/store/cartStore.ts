// ===== Step 7. Zustand로 같은 장바구니 만들어 보기 =====
// Day 17의 CartContext 와 같은 일(장바구니 숫자 나눠 주기)을 Zustand 로 짧게 만든 모양이에요.
// Provider 로 감쌀 필요가 없고, 필요한 컴포넌트에서 useCartStore(...) 로 바로 꺼내요.
import { create } from 'zustand';

// 저장소(store)에 들어 있는 값과 함수의 모양
type CartState = {
  cartIds: number[];
  addToCart: (id: number) => void;
};

// create<CartState>()(...) — 괄호가 두 번! TS에서 타입을 알려 줄 때 Zustand 공식 문서가 쓰는 모양이에요.
export const useCartStore = create<CartState>()((set) => ({
  cartIds: [],
  addToCart: (id) => set((state) => ({ cartIds: [...state.cartIds, id] })),
}));
