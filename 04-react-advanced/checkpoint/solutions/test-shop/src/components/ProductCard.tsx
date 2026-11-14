// 상품 카드 — 링크(사진·글)와 하트 버튼을 따로 둬요
import { Link } from 'react-router';
import { formatPrice } from '../utils.ts';
import type { Product } from '../types.ts';

type ProductCardProps = {
  product: Product;
  liked: boolean;
  onToggleLike: (id: number) => void;
};

function ProductCard({ product, liked, onToggleLike }: ProductCardProps) {
  // 바뀌는 배경 class 만 둘 중 하나로
  const likeBgClass = liked ? 'bg-red-100' : 'bg-white/90';

  return (
    <li className="relative overflow-hidden rounded-xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <Link className="block" to={`/products/${product.id}`}>
        <img className="h-40 w-full bg-gray-200 object-cover" src={product.image} alt={product.name} />
        <div className="px-3.5 pt-3 pb-4">
          <span className="text-xs text-gray-500">{product.category}</span>
          <h3 className="mt-1 mb-2 text-base font-bold">{product.name}</h3>
          <p className="font-bold">{formatPrice(product.price)}</p>
        </div>
      </Link>
      <button
        className={`absolute top-2.5 right-2.5 size-9 cursor-pointer rounded-full text-lg text-red-500 ${likeBgClass}`}
        type="button"
        aria-label={liked ? '찜 취소' : '찜하기'}
        onClick={() => onToggleLike(product.id)}
      >
        {liked ? '♥' : '♡'}
      </button>
    </li>
  );
}

export default ProductCard;
