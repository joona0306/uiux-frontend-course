// AI 초안을 고친 정답 — 고친 줄마다 "고침 n" 표시를 달았어요. (정답.md 의 표와 같은 번호)
// 이 파일을 쓰려면 main.tsx 에서 <App /> 을 <CartProvider> 로 감싸야 해요. (고침 4 덕분에 안 감싸면 오류 메시지가 분명해져요)
import { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { useParams } from 'react-router';
import { products } from '../data/products.ts';
import { formatPrice } from '../utils.ts';

type CartContextValue = {
  cartIds: number[];
  addToCart: (id: number) => void;
};

// 고침 4: {} as ... 로 속이지 않고, Provider 밖의 처음값을 솔직하게 null 로 둬요
const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cartIds, setCartIds] = useState<number[]>([]);

  function addToCart(id: number) {
    setCartIds([...cartIds, id]);
  }

  return <CartContext.Provider value={{ cartIds, addToCart }}>{children}</CartContext.Provider>;
}

// 고침 4: Provider 안인지 확인하는 훅 (Day 17 의 useCart 와 같은 모양)
function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart는 CartProvider 안에서만 쓸 수 있어요.');
  }
  return context;
}

function ProductDetailDraft() {
  const { id } = useParams<'id'>();
  const { cartIds, addToCart } = useCart();
  const [seconds, setSeconds] = useState(0);
  const product = products.find((item) => item.id === Number(id)); // 고침 1: 주소의 id 는 글자 → Number()

  useEffect(() => {
    const timerId = setInterval(() => {
      setSeconds((current) => current + 1);
    }, 1000);
    return () => clearInterval(timerId); // 고침 3: 정리 함수로 타이머 멈추기
  }, []);

  if (!product) {
    return <p>상품을 찾을 수 없어요</p>;
  }

  const priceText = formatPrice(product.price); // 고침 2: @ts-ignore 를 지우고 진짜 필드 이름(price)으로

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
