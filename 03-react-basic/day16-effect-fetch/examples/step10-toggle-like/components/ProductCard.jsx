// ===== Step 10. 좋아요 토글하기 =====
// 하트를 누르면 부모(App)가 준 onToggleLike 를 이 상품의 id 와 함께 불러요.
import { formatPrice } from '../utils.js';

function ProductCard({ product, onToggleLike }) {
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
