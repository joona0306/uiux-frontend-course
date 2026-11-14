// ===== Step 3. 상품 카드 목록 — Tailwind 반응형 grid =====
// 카드 전체가 상세 페이지로 가는 링크예요.
import { Link } from 'react-router';
import type { Product } from '../types.ts';
// ===== Step 5. CSS Module 가격표 — 조건부 class =====
import PriceTag from './PriceTag.tsx';

type ProductCardProps = {
  product: Product;
};

function ProductCard({ product }: ProductCardProps) {
  return (
    <li className="overflow-hidden rounded-xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <Link className="block" to={`/products/${product.id}`}>
        <img className="h-40 w-full bg-gray-200 object-cover" src={product.image} alt={product.name} />
        <div className="px-3.5 pt-3 pb-4">
          <span className="text-xs text-gray-500">{product.category}</span>
          <h3 className="mt-1 mb-2 text-base font-bold">{product.name}</h3>
          {/* ===== Step 5. CSS Module 가격표 — 조건부 class ===== */}
          <PriceTag price={product.price} />
        </div>
      </Link>
    </li>
  );
}

export default ProductCard;
