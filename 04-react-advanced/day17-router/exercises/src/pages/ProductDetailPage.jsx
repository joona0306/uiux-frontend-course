// ===== Step 8. 동적 경로와 useParams =====
// 주소가 /products/3 이면 useParams()가 { id: '3' } 을 돌려줘요.
import { useParams, Link } from 'react-router';
import { formatPrice } from '../utils.js';

function ProductDetailPage({ products, isLoading, error, onToggleLike }) {
  const { id } = useParams();

  // ===== Step 12. 상세 페이지에도 불러오는 중 표시하기 =====
  // 상세 주소로 바로 들어오면 아직 데이터가 없어요. 그동안은 안내만 보여 줘요.
  if (isLoading) {
    return <p className="page">상품 정보를 불러오는 중이에요...</p>;
  }
  if (error !== '') {
    return <p className="page">{error}</p>;
  }

  // ===== Step 9. 상세 페이지 완성하기 =====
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
        {/* TODO 7. 아래 span을 Link로 바꿔, 누르면 /category/카테고리이름 으로 가게 하세요.
            힌트: to={`/category/${...}`} — Step 10에서 카드 링크를 만든 방법과 같아요.
            className="product-category"는 그대로 두세요. */}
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
        <Link className="back-link" to="/">
          ← 목록으로
        </Link>
      </div>
    </section>
  );
}

export default ProductDetailPage;
