// ===== Step 8. 동적 경로와 useParams =====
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
  // id 의 타입은 string | undefined — 주소에서 꺼낸 값은 "글자이거나, 없을 수도 있음"
  const { id } = useParams<'id'>();
  // ===== Step 15. Provider로 감싸고 props 걷어 내기 =====
  const { addToCart } = useCart();

  // ===== Step 12. 상세 페이지에도 불러오는 중 표시하기 =====
  // 상세 주소로 바로 들어오면 아직 데이터가 없어요. 그동안은 안내만 보여 줘요.
  if (isLoading) {
    return <p className="page">상품 정보를 불러오는 중이에요...</p>;
  }
  if (error !== '') {
    return <p className="page">{error}</p>;
  }

  // ===== Step 9. 상세 페이지 완성하기 =====
  // 주소에서 꺼낸 id는 "문자열"이에요. 데이터의 id는 숫자라서 Number()로 바꿔 비교해요.
  // (item.id === id 로 쓰면 TS가 error TS2367 로 "숫자와 글자는 같을 수 없어요"라고 알려 줘요)
  const product = products.find((item) => item.id === Number(id));

  // find 의 결과는 Product | undefined. 못 찾은 경우를 먼저 돌려보내면(좁히기)
  // 아래에서는 TS가 product 를 Product 로 알아요.
  if (!product) {
    return (
      <section className="page">
        <h2>상품을 찾을 수 없어요</h2>
        <p>{id}번 상품은 없어요.</p>
        <Link to="/">← 목록으로</Link>
      </section>
    );
  }

  // 도전 과제. 번호가 하나 작은/큰 상품을 찾아요. 없으면 undefined (타입: Product | undefined)
  const prevProduct = products.find((item) => item.id === product.id - 1);
  const nextProduct = products.find((item) => item.id === product.id + 1);

  return (
    <section className="detail">
      <img className="detail-image" src={product.image} alt={product.name} />
      <div className="detail-info">
        {/* TODO 7. span → Link. 템플릿 리터럴로 주소를 만들어요 */}
        <Link className="product-category" to={`/category/${product.category}`}>
          {product.category}
        </Link>
        <h2 className="detail-name">{product.name}</h2>
        <p className="detail-price">{formatPrice(product.price)}</p>
        <button
          className="detail-like"
          type="button"
          onClick={() => onToggleLike(product.id)}
        >
          {product.liked ? '♥ 좋아요 취소' : '♡ 좋아요'}
        </button>
        {/* ===== Step 13. 장바구니 개수를 props로 내려 보기 ===== */}
        <button className="detail-cart" type="button" onClick={() => addToCart(product.id)}>
          장바구니 담기
        </button>
        <Link className="back-link" to="/">
          ← 목록으로
        </Link>

        {/* 도전 과제. 이전/다음 상품은 있을 때만(&&) 보여 줘요. && 뒤에서는 TS도 undefined가 아님을 알아요 */}
        <div className="detail-pager">
          {prevProduct && (
            <Link to={`/products/${prevProduct.id}`}>← {prevProduct.name}</Link>
          )}
          {nextProduct && (
            <Link to={`/products/${nextProduct.id}`}>{nextProduct.name} →</Link>
          )}
        </div>
      </div>
    </section>
  );
}

export default ProductDetailPage;
