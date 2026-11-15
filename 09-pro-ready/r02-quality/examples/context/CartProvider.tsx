// state 가 있으니 클라이언트 컴포넌트 → 파일 맨 첫 줄에 'use client'
'use client';

import { useState } from 'react';
import type { ReactNode } from 'react';
import { CartContext } from '@/context/CartContext';
import type { CartContextValue } from '@/context/CartContext';

type CartProviderProps = {
  children: ReactNode;
};

// app/layout.tsx 에서 {children} 을 감싸요. layout 은 서버 컴포넌트로 그대로 두고, 감싸는 이 부분만 클라이언트예요.
export default function CartProvider({ children }: CartProviderProps) {
  const [cartIds, setCartIds] = useState<number[]>([]);

  function addToCart(id: number) {
    if (cartIds.includes(id)) return; // 이미 담았으면 그대로
    setCartIds([...cartIds, id]);
  }

  // satisfies: "이 객체는 CartContextValue 약속을 지켜야 해요" 라고 검사만 해요
  const value = { cartIds, addToCart } satisfies CartContextValue;

  return <CartContext value={value}>{children}</CartContext>;
}
