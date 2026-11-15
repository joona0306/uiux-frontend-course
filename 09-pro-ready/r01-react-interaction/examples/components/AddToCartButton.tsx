'use client';

import Button from '@/components/Button';
import { useCart } from '@/context/CartContext';

type AddToCartButtonProps = {
  itemId: number;
};

// 상세 페이지(서버 컴포넌트)에서 itemId 만 넘겨 받는 클릭 버튼 (onClick 은 'use client' 안에서만 써요)
export default function AddToCartButton({ itemId }: AddToCartButtonProps) {
  const { cartIds, addToCart } = useCart();
  const added = cartIds.includes(itemId);

  return (
    <Button variant={added ? 'secondary' : 'primary'} onClick={() => addToCart(itemId)}>
      {added ? '담았어요' : '담기'}
    </Button>
  );
}
