// 상품 1개 = 카드 1개. ProductCard.module.css 대신 Tailwind 클래스로 꾸며요.
import clsx from 'clsx';
import { Link } from 'react-router';
import { formatPrice } from '../utils.ts';
import type { Product } from '../types.ts';

type ProductCardProps = {
  product: Product;
  onToggleLike: (id: number) => void;
};

function ProductCard({ product, onToggleLike }: ProductCardProps) {
  // ===== Step 6. 조건부 클래스와 Tailwind =====
  // 바뀌는 클래스(배경색)만 조건에 넣어요. 공통 클래스는 아래 button에 그대로 써요.
  const likeBgClass = product.liked ? 'bg-red-100' : 'bg-white/90';

  return (
    // ===== Step 3. 간격·색·글꼴로 카드 만들기 =====
    // ===== Step 5. hover로 움직임 주기 =====
    // ===== Step 7. 반응형 — sm·md·lg =====
    <li className="relative w-full overflow-hidden rounded-xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md sm:w-55">
      <Link className="block" to={`/products/${product.id}`}>
        <img
          className="h-40 w-full bg-gray-200 object-cover"
          src={product.image}
          alt={product.name}
        />
        <div className="px-3.5 pt-3 pb-4">
          <span className="text-xs text-gray-500">{product.category}</span>
          <h2 className="mt-1 mb-2 text-base font-bold">{product.name}</h2>
          <p className="font-bold">{formatPrice(product.price)}</p>
        </div>
      </Link>
      <button
        className={clsx(
          'absolute top-2.5 right-2.5 size-9 cursor-pointer rounded-full text-lg text-red-500 transition hover:scale-110',
          likeBgClass,
        )}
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
