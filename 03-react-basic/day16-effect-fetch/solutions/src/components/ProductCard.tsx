// Day 16 정답 — 상품 카드
// 화면 구조와 클래스 이름은 docs/shared/product-app-markup.html 과 똑같아요. (공통 CSS 그대로 재사용)
import { formatPrice } from '../utils.ts';
import type { Product } from '../types.ts';

// TODO 6. 카드는 state 가 없어요. 좋아요가 바뀌면 products 전체가 바뀌어야 하니
//   데이터 주인(App)이 준 onToggleLike 를 불러 "이 상품 눌렸어요"라고 알리기만 해요.
type ProductCardProps = {
  product: Product;
  onToggleLike: (id: number) => void; // id 하나를 받고, 돌려주는 값은 없는 함수
};

function ProductCard({ product, onToggleLike }: ProductCardProps) {
  return (
    <li className="product-card">
      <img className="product-image" src={product.image} alt={product.name} />
      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <h2 className="product-name">{product.name}</h2>
        {/* Day 08 과 같은 formatPrice — 39000 → '39,000원' */}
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
