'use client';

import { useCart } from '@/context/CartContext';

// 헤더에 보이는 담은 개수 (CartProvider 안에서만 쓸 수 있어요)
export default function CartCount() {
  const { cartIds } = useCart();

  return <span className="text-body text-text-muted">담은 항목 {cartIds.length}개</span>;
}
