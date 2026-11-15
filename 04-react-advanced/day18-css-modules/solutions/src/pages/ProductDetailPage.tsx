// Day 18 기본 과제 정답 — 상세 페이지를 CSS Modules로 바꾸기
import { useParams, Link } from 'react-router';
import { formatPrice } from '../utils.ts';
import type { Product } from '../types.ts';
import { useCart } from '../context/CartContext.ts';
// TODO 2
import styles from './ProductDetailPage.module.css';

type ProductDetailPageProps = {
  products: Product[];
  isLoading: boolean;
  error: string;
  onToggleLike: (id: number) => void;
};

function ProductDetailPage({ products, isLoading, error, onToggleLike }: ProductDetailPageProps) {
  const { id } = useParams<'id'>();
  const { addToCart } = useCart();

  // TODO 3. className="문자열" → className={styles.이름}
  if (isLoading) {
    return <p className={styles.page}>상품 정보를 불러오는 중이에요...</p>;
  }
  if (error !== '') {
    return <p className={styles.page}>{error}</p>;
  }

  const product = products.find((item) => item.id === Number(id));

  if (!product) {
    return (
      <section className={styles.page}>
        <h2>상품을 찾을 수 없어요</h2>
        <p>{id}번 상품은 없어요.</p>
        <Link to="/">← 목록으로</Link>
      </section>
    );
  }

  // TODO 4. 조건부 클래스 — ProductCard의 하트 버튼과 같은 방법이에요.
  const likeClassName = product.liked
    ? `${styles.likeBtn} ${styles.liked}`
    : styles.likeBtn;

  return (
    <section className={styles.detail}>
      <img className={styles.image} src={product.image} alt={product.name} />
      <div className={styles.info}>
        <span className={styles.category}>{product.category}</span>
        <h2 className={styles.name}>{product.name}</h2>
        <p className={styles.price}>{formatPrice(product.price)}</p>
        <button
          className={likeClassName}
          type="button"
          onClick={() => onToggleLike(product.id)}
        >
          {product.liked ? '♥ 좋아요 취소' : '♡ 좋아요'}
        </button>
        <button className={styles.cartBtn} type="button" onClick={() => addToCart(product.id)}>
          장바구니 담기
        </button>
        <Link className={styles.backLink} to="/">
          ← 목록으로
        </Link>
      </div>
    </section>
  );
}

export default ProductDetailPage;
