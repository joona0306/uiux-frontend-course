// 상품 카드 정답 — 하트 버튼을 링크 "밖"에 둬요. (링크 안 버튼은 HTML 규칙에도 어긋나요 — Day 17)
import { Link } from 'react-router';
import type { Product } from '../types.ts';
import PriceTag from './PriceTag.tsx';
import LikeButton from './LikeButton.tsx';

type ProductCardProps = {
  product: Product;
  liked: boolean;
  onToggleLike: (id: number) => void;
};

function ProductCard({ product, liked, onToggleLike }: ProductCardProps) {
  return (
    // TODO 5. 하트를 카드 오른쪽 위에 겹치려면 카드에 relative, 하트 묶음에 absolute
    <li className="relative overflow-hidden rounded-xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <Link className="block" to={`/products/${product.id}`}>
        <img className="h-40 w-full bg-gray-200 object-cover" src={product.image} alt={product.name} />
        <div className="px-3.5 pt-3 pb-4">
          <span className="text-xs text-gray-500">{product.category}</span>
          <h3 className="mt-1 mb-2 text-base font-bold">{product.name}</h3>
          <PriceTag price={product.price} />
        </div>
      </Link>
      <div className="absolute top-2.5 right-2.5">
        <LikeButton liked={liked} onToggle={() => onToggleLike(product.id)} />
      </div>
    </li>
  );
}

export default ProductCard;
