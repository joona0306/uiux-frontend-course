// ===== Step 6. ProductCard 컴포넌트로 나누기 =====
// Day 08 의 createProductCard(product) 함수 = React 의 ProductCard 컴포넌트
// 화면 구조와 클래스 이름은 docs/shared/product-app-markup.html 과 똑같아요.
import { formatPrice } from '../utils.js';

function ProductCard({ product }) {
  return (
    <li className="product-card">
      <img className="product-image" src={product.image} alt={product.name} />
      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <h2 className="product-name">{product.name}</h2>
        <p className="product-price">{formatPrice(product.price)}</p>
      </div>
      <button className="like-btn" type="button" aria-label="좋아요">
        {product.liked ? '♥' : '♡'}
      </button>
    </li>
  );
}

export default ProductCard;
