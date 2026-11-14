// 상품 1개 = 카드 1개. (Day 16 따라 치기 최종본과 같아요)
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
