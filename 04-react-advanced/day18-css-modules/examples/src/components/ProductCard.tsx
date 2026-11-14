// 상품 1개 = 카드 1개.
import { Link } from 'react-router';
import { formatPrice } from '../utils.ts';
import type { Product } from '../types.ts';
// ===== Step 3. 상품 카드에 CSS Modules 적용하기 =====
import styles from './ProductCard.module.css';

type ProductCardProps = {
  product: Product;
  onToggleLike: (id: number) => void;
};

function ProductCard({ product, onToggleLike }: ProductCardProps) {
  // ===== Step 5. 조건부 클래스 만들기 =====
  // 좋아요한 상품이면 likeBtn + liked 두 개, 아니면 likeBtn 하나만.
  const likeClassName = product.liked
    ? `${styles.likeBtn} ${styles.liked}`
    : styles.likeBtn;

  return (
    <li className={styles.card}>
      <Link className={styles.link} to={`/products/${product.id}`}>
        <img className={styles.image} src={product.image} alt={product.name} />
        <div className={styles.info}>
          <span className={styles.category}>{product.category}</span>
          <h2 className={styles.name}>{product.name}</h2>
          <p className={styles.price}>{formatPrice(product.price)}</p>
        </div>
      </Link>
      {/* ===== Step 4. 여러 클래스 조합하기 ===== */}
      {/* class 여러 개 = 띄어쓰기로 이어 붙인 문자열. 템플릿 리터럴로 만들어요. */}
      <button
        className={likeClassName}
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
