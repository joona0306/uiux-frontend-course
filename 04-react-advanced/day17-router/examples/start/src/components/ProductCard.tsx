// ===== (Day 16) Step 10. 좋아요 토글하기 =====
// 하트를 누르면 부모(App)가 준 onToggleLike 를 이 상품의 id 와 함께 불러요.
// onToggleLike: (id: number) => void — "숫자 id 하나를 받고, 돌려주는 값은 없는 함수" (Day 13·15 함수 props 타입)
import { formatPrice } from '../utils.ts';
import type { Product } from '../types.ts';

type ProductCardProps = {
  product: Product;
  onToggleLike: (id: number) => void;
};

function ProductCard({ product, onToggleLike }: ProductCardProps) {
  return (
    <li className="product-card">
      <img className="product-image" src={product.image} alt={product.name} />
      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <h2 className="product-name">{product.name}</h2>
        <p className="product-price">{formatPrice(product.price)}</p>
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
