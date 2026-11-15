// Day 19 기본 과제 — 상세 페이지를 Tailwind로 다시 만들기
// 각 TODO에 "디자이너가 넘겨준 수치(Figma 속성 패널 값)"가 적혀 있어요. 알맞은 Tailwind 클래스로 바꿔 보세요.
// 숫자 → 클래스: 간격·크기는 "px ÷ 4" (예: 24px → 6, 40px → 10). README의 대응표를 옆에 열어 두세요.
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

  // TODO 1. 아래 세 화면(불러오는 중 / 오류 / 상품 없음)의 className="page" 를 Tailwind로 바꾸세요.
  //   수치: 위아래 안쪽 여백 40px, 좌우 안쪽 여백 24px
  if (isLoading) {
    return <p className="page">상품 정보를 불러오는 중이에요...</p>;
  }
  if (error !== '') {
    return <p className="page">{error}</p>;
  }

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
    // TODO 2. className="detail" → Tailwind
    //   수치: 모바일에서는 사진 위·정보 아래(세로 Auto Layout), 768px 이상(md)에서는 가로로 나란히
    //         간격(gap) 32px, 위아래 여백 40px, 좌우 여백 24px
    <section className="detail">
      {/* TODO 3. className="detail-image" → Tailwind
          수치: 너비 100%, 최대 너비 400px, 모서리 12px, 배경 회색(gray-200) */}
      <img className="detail-image" src={product.image} alt={product.name} />

      {/* TODO 4. 정보 영역 4곳을 Tailwind로
          div   : 세로 Auto Layout, 왼쪽 정렬(items-start), 간격 12px
          span  : 12px, 회색 글자(gray-500)
          h2    : 28px(딱 맞는 클래스가 없어요 → 대괄호 [ ] 를 써 보세요), 굵게
          p     : 24px(text-2xl), 굵게 */}
      <div className="detail-info">
        <span className="product-category">{product.category}</span>
        <h2 className="detail-name">{product.name}</h2>
        <p className="detail-price">{formatPrice(product.price)}</p>

        {/* TODO 5. 좋아요 버튼
            공통: 좌우 18px(4.5) 위아래 10px, 1px 빨간 테두리(border-red-500), 완전 둥글게, 14px 글자, 손가락 커서
            좋아요 전: 흰 배경, 빨간 글자, 마우스를 올리면 아주 연한 빨강 배경(red-50)
            좋아요 후: 빨간 배경(red-500), 흰 글자
            힌트: Step 6처럼 clsx(공통 클래스, 바뀌는 클래스)로 써요. 파일 맨 위에 import clsx from 'clsx'; 도 넣어요.
            바로 아래 "장바구니 담기" 버튼(className="detail-cart")도 함께: 테두리 없이 검은 배경(gray-900), 흰 글자,
            크기·둥글기·글자 크기·커서는 좋아요 버튼과 같게. */}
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

        {/* TODO 6. className="back-link" → 회색 글자(gray-500), 마우스를 올리면 밑줄(underline) */}
        <Link className="back-link" to="/">
          ← 목록으로
        </Link>
      </div>
    </section>
  );
}

export default ProductDetailPage;
