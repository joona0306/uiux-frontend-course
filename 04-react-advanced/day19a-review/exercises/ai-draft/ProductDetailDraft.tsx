// AI 가 만들어 준 코드 (초안) — 그대로 쓰면 안 돼요!
// 질문: "상품 상세 페이지를 만들어 줘. 가격을 보여 주고, 머문 시간을 초로 세고,
//        장바구니 담기 버튼과 담은 개수는 Context 로 나눠 줘"
import { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { useParams } from 'react-router';
import { products } from '../data/products.ts';
import { formatPrice } from '../utils.ts';

type CartContextValue = {
  cartIds: number[];
  addToCart: (id: number) => void;
};

const CartContext = createContext({} as CartContextValue);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cartIds, setCartIds] = useState<number[]>([]);

  function addToCart(id: number) {
    setCartIds([...cartIds, id]);
  }

  return <CartContext.Provider value={{ cartIds, addToCart }}>{children}</CartContext.Provider>;
}

function ProductDetailDraft() {
  const { id } = useParams<'id'>();
  const { cartIds, addToCart } = useContext(CartContext);
  const [seconds, setSeconds] = useState(0);
  const product = products.find((item) => item.id === id);

  useEffect(() => {
    setInterval(() => {
      setSeconds((current) => current + 1);
    }, 1000);
  }, []);

  if (!product) {
    return <p>상품을 찾을 수 없어요</p>;
  }

  // @ts-ignore
  const priceText = formatPrice(product.cost);

  return (
    <section>
      <h2>{product.name}</h2>
      <p>{priceText}</p>
      <p>이 페이지에 머문 시간 {seconds}초</p>
      <button type="button" onClick={() => addToCart(product.id)}>
        장바구니 담기 ({cartIds.length})
      </button>
    </section>
  );
}

export default ProductDetailDraft;
