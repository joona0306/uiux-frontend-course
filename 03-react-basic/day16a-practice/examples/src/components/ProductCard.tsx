// 상품 1개 = 카드 1개. Day 16 따라 치기 최종본에 "담기" 버튼을 더했어요.
import { formatPrice } from '../utils.ts';
import type { Product } from '../types.ts';

// ===== Step 7. 카드에 담기 버튼 =====
// quantity(담은 개수)와 onAddToCart(담기 함수)는 데이터 주인 App 이 내려 줘요. 카드는 state 가 없어요.
type ProductCardProps = {
  product: Product;
  quantity: number;
  onToggleLike: (id: number) => void;
  onAddToCart: (id: number) => void;
};

function ProductCard({ product, quantity, onToggleLike, onAddToCart }: ProductCardProps) {
  return (
    <li className="product-card">
      <img className="product-image" src={product.image} alt={product.name} />
      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <h2 className="product-name">{product.name}</h2>
        <p className="product-price">{formatPrice(product.price)}</p>
        {/* ===== Step 7. 카드에 담기 버튼 ===== */}
        <button className="cart-btn" type="button" onClick={() => onAddToCart(product.id)}>
          {quantity > 0 ? `담기 (${quantity})` : '담기'}
        </button>
      </div>
      <button
        className="like-btn"
        type="button"
        aria-label="좋아요"
        onClick={() => onToggleLike(product.id)}
      >
        {product.liked ? '♥' : '♡'}
      </button>
    </li>
  );
}

export default ProductCard;
