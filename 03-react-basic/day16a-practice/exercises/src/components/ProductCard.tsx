// 상품 1개 = 카드 1개. 따라 치기(Step 7)에서 "담기" 버튼까지 만든 상태예요.
import { formatPrice } from '../utils.ts';
import type { Product } from '../types.ts';

// TODO 3-1. App 이 내려 주는 onRemoveFromCart 도 props 로 받으세요.
//   타입에 onRemoveFromCart: (id: number) => void; 한 줄을 더하고, 아래 { } 안에도 이름을 더해요.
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
        {/* TODO 3-2. 아래 담기 버튼을 <div className="cart-buttons"> 로 감싸고, 담기 버튼 바로 아래에
            "담은 게 있을 때만" 보이는 빼기 버튼을 넣으세요.
            <button className="cart-btn" type="button">빼기</button>
            누르면 onRemoveFromCart(product.id) 를 불러요. (힌트: quantity > 0 && ...) */}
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
