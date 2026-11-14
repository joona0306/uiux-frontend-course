// 상품 카드 정답 — 담기 + 빼기
import { formatPrice } from '../utils.js';

function ProductCard({ product, quantity, onToggleLike, onAddToCart, onRemoveFromCart }) {
  return (
    <li className="product-card">
      <img className="product-image" src={product.image} alt={product.name} />
      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <h2 className="product-name">{product.name}</h2>
        <p className="product-price">{formatPrice(product.price)}</p>
        <div className="cart-buttons">
          <button className="cart-btn" type="button" onClick={() => onAddToCart(product.id)}>
            {quantity > 0 ? `담기 (${quantity})` : '담기'}
          </button>
          {/* TODO 3. 담은 게 있을 때만 빼기 버튼 — && 왼쪽은 꼭 참/거짓 비교식 (quantity 만 쓰면 0 이 보여요) */}
          {quantity > 0 && (
            <button className="cart-btn" type="button" onClick={() => onRemoveFromCart(product.id)}>
              빼기
            </button>
          )}
        </div>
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
