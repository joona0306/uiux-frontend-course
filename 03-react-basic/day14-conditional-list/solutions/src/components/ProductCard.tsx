// Day 14 정답 — 상품 카드 컴포넌트
import { formatPrice } from '../utils.ts';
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
        {/* TODO 1. 숫자 → "39,000원" 모양 바꾸기는 Day 08 과 같은 formatPrice 도구로 */}
        <p className="product-price">{formatPrice(product.price)}</p>
        {/* TODO 2. && — 왼쪽이 참일 때만 오른쪽을 그려요.
            왼쪽을 비교식(>=)으로 써서 항상 true/false 가 나오게 해요(숫자 0 이 화면에 찍히는 실수 방지). */}
        {product.price >= 50000 && <span className="badge">무료배송</span>}
      </div>
      <button className="like-btn" type="button" aria-label="좋아요">
        {/* TODO 3. 둘 중 하나를 고를 때는 삼항 연산자 */}
        {product.liked ? '♥' : '♡'}
      </button>
    </li>
  );
}

export default ProductCard;
