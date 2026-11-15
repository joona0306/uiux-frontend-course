// 상품 상세
import { useParams, Link } from 'react-router';
import { products } from '../data/products.ts';
import { formatPrice } from '../utils.ts';

type ProductDetailPageProps = {
  likedIds: number[];
  onToggleLike: (id: number) => void;
};

function ProductDetailPage({ likedIds, onToggleLike }: ProductDetailPageProps) {
  const { id } = useParams<'id'>();
  // 버그 6 고침: useParams 의 값은 문자열 '3', 데이터의 id 는 숫자 3 → Number() 로 맞춰 비교
  const product = products.find((item) => item.id === Number(id));

  if (!product) {
    return (
      <section>
        <h2 className="mb-2 text-2xl font-bold">상품을 찾을 수 없어요</h2>
        <p className="mb-4 text-gray-600">{id}번 상품은 없어요.</p>
        <Link className="text-blue-600 hover:underline" to="/">
          ← 목록으로
        </Link>
      </section>
    );
  }

  const liked = likedIds.includes(product.id);

  return (
    <section className="flex flex-col gap-8 md:flex-row">
      <img className="w-full max-w-100 rounded-xl bg-gray-200" src={product.image} alt={product.name} />
      <div className="flex flex-col items-start gap-3">
        <span className="text-xs text-gray-500">{product.category}</span>
        <h2 className="text-[28px] font-bold">{product.name}</h2>
        <p className="text-2xl font-bold">{formatPrice(product.price)}</p>
        <button
          className={`cursor-pointer rounded-full border border-red-500 px-4 py-2 text-sm ${
            liked ? 'bg-red-500 text-white' : 'bg-white text-red-500'
          }`}
          type="button"
          onClick={() => onToggleLike(product.id)}
        >
          {liked ? '♥ 찜 취소' : '♡ 찜하기'}
        </button>
        <Link className="text-gray-500 hover:underline" to="/">
          ← 목록으로
        </Link>
      </div>
    </section>
  );
}

export default ProductDetailPage;
