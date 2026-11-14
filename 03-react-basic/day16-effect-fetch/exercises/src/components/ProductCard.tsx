// Day 16 기본 과제 — 상품 카드 (Day 14 에서 만든 것과 같아요)
import { formatPrice } from '../utils.ts';
import type { Product } from '../types.ts';

// TODO 6 (이어서). props 로 onToggleLike 도 받고, 하트 버튼을 누르면 onToggleLike(product.id) 를 부르게 하세요.
//   타입에도 onToggleLike: (id: number) => void; 한 줄을 더해요.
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
        <p className="product-price">{formatPrice(product.price)}</p>
      </div>
      <button className="like-btn" type="button" aria-label="좋아요">
        {product.liked ? '♥' : '♡'}
      </button>
    </li>
  );
}

export default ProductCard;
