// Day 18 기본 과제 — 상세 페이지를 CSS Modules로 바꾸기
// TODO 1은 ProductDetailPage.module.css 에 있어요. 그걸 먼저 하고 오세요.
import { useParams, Link } from 'react-router';
// TODO 2. 이 줄 아래에 ProductDetailPage.module.css 를 styles 라는 이름으로 import 하세요.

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

  // TODO 3. 이 파일의 className="..." 11곳을 className={styles.이름} 으로 바꾸세요. (좋아요 버튼은 TODO 4에서 해요)
  //   한곳에 몰아서 쓰지 말고, 아래 각 className 자리에서 그 자리의 글자를 고쳐요.
  //   TODO 1의 표를 보며 이름을 맞춰요. 예) className="detail-image" → className={styles.image}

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
        {/* TODO 4. 좋아요한 상품(product.liked가 true)이면 likeBtn과 liked 두 class를,
            아니면 likeBtn 하나만 붙이세요. 힌트: 삼항 연산자 + 템플릿 리터럴 */}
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
