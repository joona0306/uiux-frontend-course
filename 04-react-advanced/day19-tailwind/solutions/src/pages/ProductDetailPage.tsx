// Day 19 기본 과제 정답 — 상세 페이지를 Tailwind로
import clsx from 'clsx';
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

  // TODO 1. 40px → 10, 24px → 6 (px ÷ 4)
  if (isLoading) {
    return <p className="px-6 py-10">상품 정보를 불러오는 중이에요...</p>;
  }
  if (error !== '') {
    return <p className="px-6 py-10">{error}</p>;
  }

  const product = products.find((item) => item.id === Number(id));

  if (!product) {
    return (
      <section className="px-6 py-10">
        <h2>상품을 찾을 수 없어요</h2>
        <p>{id}번 상품은 없어요.</p>
        <Link to="/">← 목록으로</Link>
      </section>
    );
  }

  // TODO 5. 바뀌는 클래스(배경·글자색·hover)만 조건으로 골라요.
  //   bg-white 와 bg-red-500 을 함께 붙이면 어느 쪽이 이길지 클래스 순서로 정할 수 없어요.
  const likeStateClass = product.liked
    ? 'bg-red-500 text-white'
    : 'bg-white text-red-500 hover:bg-red-50';

  return (
    // TODO 2. 모바일 세로(flex-col) → md 이상 가로(md:flex-row). gap 32px → 8
    <section className="flex flex-col gap-8 px-6 py-10 md:flex-row">
      {/* TODO 3. 최대 너비 400px → max-w-100 (100 × 4 = 400), 모서리 12px → rounded-xl */}
      <img
        className="w-full max-w-100 rounded-xl bg-gray-200"
        src={product.image}
        alt={product.name}
      />

      {/* TODO 4. 28px은 기본 크기표에 없어서 text-[28px] (대괄호 = 임의 값) */}
      <div className="flex flex-col items-start gap-3">
        <span className="text-xs text-gray-500">{product.category}</span>
        <h2 className="text-[28px] font-bold">{product.name}</h2>
        <p className="text-2xl font-bold">{formatPrice(product.price)}</p>

        <button
          className={clsx('cursor-pointer rounded-full border border-red-500 px-4.5 py-2.5 text-sm', likeStateClass)}
          type="button"
          onClick={() => onToggleLike(product.id)}
        >
          {product.liked ? '♥ 좋아요 취소' : '♡ 좋아요'}
        </button>
        <button className="cursor-pointer rounded-full bg-gray-900 px-4.5 py-2.5 text-sm text-white" type="button" onClick={() => addToCart(product.id)}>
          장바구니 담기
        </button>

        {/* TODO 6 */}
        <Link className="text-gray-500 hover:underline" to="/">
          ← 목록으로
        </Link>
      </div>
    </section>
  );
}

export default ProductDetailPage;
