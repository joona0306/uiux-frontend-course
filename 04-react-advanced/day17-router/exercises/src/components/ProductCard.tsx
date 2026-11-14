// 상품 1개 = 카드 1개. 화면 구조는 docs/shared/product-app-markup.html 과 같아요.
import { Link } from 'react-router';
import { formatPrice } from '../utils.ts';
import type { Product } from '../types.ts';

type ProductCardProps = {
  product: Product;
  onToggleLike: (id: number) => void;
};

function ProductCard({ product, onToggleLike }: ProductCardProps) {
  return (
    <li className="product-card">
      {/* ===== Step 10. 카드에서 상세 페이지로 연결하기 ===== */}
      {/* 하트 버튼은 링크 밖에 둬요. (링크 안에 버튼을 넣으면 안 돼요) */}
      <Link to={`/products/${product.id}`}>
        <img className="product-image" src={product.image} alt={product.name} />
        <div className="product-info">
          <span className="product-category">{product.category}</span>
          <h2 className="product-name">{product.name}</h2>
          <p className="product-price">{formatPrice(product.price)}</p>
        </div>
      </Link>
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
