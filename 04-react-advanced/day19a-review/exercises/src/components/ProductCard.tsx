// 카드 전체가 상세 페이지로 가는 링크예요.
import { Link } from 'react-router';
import type { Product } from '../types.ts';
import PriceTag from './PriceTag.tsx';
// TODO 5-1. LikeButton 을 import 하세요.

// TODO 5-2. props 로 liked, onToggleLike 도 받으세요.
//   ProductCardProps 에 liked: boolean; 과 onToggleLike: (id: number) => void; 를 더하고, 구조 분해에도 넣어요.
type ProductCardProps = {
  product: Product;
};

function ProductCard({ product }: ProductCardProps) {
  return (
    // TODO 5-3. 하트를 카드 오른쪽 위에 겹치려고 해요. <li> 의 className 맨 앞에 relative 를 붙이세요.
    <li className="overflow-hidden rounded-xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <Link className="block" to={`/products/${product.id}`}>
        <img className="h-40 w-full bg-gray-200 object-cover" src={product.image} alt={product.name} />
        <div className="px-3.5 pt-3 pb-4">
          <span className="text-xs text-gray-500">{product.category}</span>
          <h3 className="mt-1 mb-2 text-base font-bold">{product.name}</h3>
          <PriceTag price={product.price} />
        </div>
      </Link>
      {/* TODO 5-4. </Link> 바로 아래(링크 "밖")에 하트를 놓으세요. 모양:
          <div className="absolute top-2.5 right-2.5">
            <LikeButton liked={...} onToggle={() => ...} />
          </div> */}
    </li>
  );
}

export default ProductCard;
