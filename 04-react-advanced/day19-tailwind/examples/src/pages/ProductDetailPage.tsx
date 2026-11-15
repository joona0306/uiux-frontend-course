// 주소가 /products/3 이면 useParams()가 { id: '3' } 을 돌려줘요.
import { useParams, Link } from 'react-router';
import { formatPrice } from '../utils.ts';
import type { Product } from '../types.ts';
import { useCart } from '../context/CartContext.ts';

type ProductDetailPageProps = {
  products: Product[];
  isLoading: boolean;
  error: string;
  onToggleLike: (id: number) => void;
};

function ProductDetailPage({ products, isLoading, error, onToggleLike }: ProductDetailPageProps) {
  const { id } = useParams<'id'>();
  const { addToCart } = useCart();

  // 상세 주소로 바로 들어오면 아직 데이터가 없어요. 그동안은 안내만 보여 줘요.
  if (isLoading) {
    return <p className="page">상품 정보를 불러오는 중이에요...</p>;
  }
  if (error !== '') {
    return <p className="page">{error}</p>;
  }

  // 주소에서 꺼낸 id는 항상 "문자열"이에요. 데이터의 id는 숫자라서 Number()로 바꿔 비교해요.
  const product = products.find((item) => item.id === Number(id));

  if (!product) {
    return (
      <section className="page">
        <h2>상품을 찾을 수 없어요</h2>
        <p>{id}번 상품은 없어요.</p>
        <Link to="/">← 목록으로</Link>
      </section>
    );
  }

  return (
    <section className="detail">
      <img className="detail-image" src={product.image} alt={product.name} />
      <div className="detail-info">
        <span className="product-category">{product.category}</span>
        <h2 className="detail-name">{product.name}</h2>
        <p className="detail-price">{formatPrice(product.price)}</p>
        <button
          className="detail-like"
          type="button"
          onClick={() => onToggleLike(product.id)}
        >
          {product.liked ? '♥ 좋아요 취소' : '♡ 좋아요'}
        </button>
        <button className="detail-cart" type="button" onClick={() => addToCart(product.id)}>
          장바구니 담기
        </button>
        <Link className="back-link" to="/">
          ← 목록으로
        </Link>
      </div>
    </section>
  );
}

export default ProductDetailPage;
