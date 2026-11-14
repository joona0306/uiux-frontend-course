// Day 14 기본 과제 — 상품 카드 컴포넌트
// TODO 1 을 할 때 아래 줄 맨 앞의 // 를 지우세요. (안 쓰는 import 가 있으면 npm run build 가 실패해서 막아 뒀어요)
// import { formatPrice } from '../utils.ts';
import type { Product } from '../types.ts';

// 상품 객체 하나를 통째로 받아요. 모양은 types.ts 의 Product 그대로
type ProductCardProps = {
  product: Product;
};

function ProductCard({ product }: ProductCardProps) {
  return (
    <li className="product-card">
      <img className="product-image" src={product.image} alt={product.name} />
      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <h2 className="product-name">{product.name}</h2>
        {/* TODO 1. 아래 '0원' 을 formatPrice(product.price) 로 바꿔 "39,000원" 처럼 나오게 하세요. */}
        <p className="product-price">0원</p>
        {/* TODO 2. 가격이 50,000원 이상인 상품에만 <span className="badge">무료배송</span> 이 보이게 하세요.
            && 를 쓰고, 왼쪽은 참/거짓이 나오는 비교식으로! */}

      </div>
      <button className="like-btn" type="button" aria-label="좋아요">
        {/* TODO 3. product.liked 가 참이면 '♥', 거짓이면 '♡' 가 나오게 하세요. (삼항 연산자) */}
        ♡
      </button>
    </li>
  );
}

export default ProductCard;
