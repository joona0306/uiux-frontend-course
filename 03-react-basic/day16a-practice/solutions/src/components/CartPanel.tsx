// 도전 과제 정답 — 장바구니 패널
// 받은 cart 와 products 로 "상품 이름 × 개수 = 금액" 줄을 만들고, 무료 배송까지 남은 금액을 알려 줘요.
// state 가 없는 컴포넌트예요. 데이터 주인은 App 이에요.
import { formatPrice } from '../utils.ts';
import type { Product } from '../types.ts';
import type { CartItem } from '../App.tsx';

const FREE_SHIPPING_PRICE = 50000; // 이 금액 이상이면 무료 배송

type CartPanelProps = {
  cart: CartItem[];
  products: Product[];
  total: number;
};

function CartPanel({ cart, products, total }: CartPanelProps) {
  const leftForFree = FREE_SHIPPING_PRICE - total;

  return (
    <section className="cart-panel">
      <h2 className="cart-panel-title">장바구니</h2>
      <ul className="cart-lines">
        {cart.map((item) => {
          // map 안에서 계산이 필요하면 중괄호 {} 로 열고 return 으로 돌려줘요
          const product = products.find((p) => p.id === item.id);
          // 못 찾으면 undefined — 확인(좁히기)한 뒤에 name·price 를 써요. 그릴 게 없으면 null
          if (!product) {
            return null;
          }
          return (
            <li key={item.id} className="cart-line">
              <span>
                {product.name} × {item.quantity}
              </span>
              <span>{formatPrice(product.price * item.quantity)}</span>
            </li>
          );
        })}
      </ul>
      <p className="cart-panel-total">
        {leftForFree > 0
          ? `${formatPrice(leftForFree)} 더 담으면 무료 배송이에요`
          : '무료 배송이에요 🚚'}
      </p>
    </section>
  );
}

export default CartPanel;
