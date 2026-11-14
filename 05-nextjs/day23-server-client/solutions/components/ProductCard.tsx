// ===== Step 4. 상품 카드 컴포넌트로 나누기 =====
// 'use client' 가 없지만, Step 6 이후로는 클라이언트 컴포넌트(ProductBrowser)가 불러 쓰기 때문에
// 이 파일도 브라우저 쪽에 함께 실려 가요. (불러 쓴 쪽을 따라감)
import Image from 'next/image';
import { formatPrice } from '@/lib/utils';
import type { Product } from '@/types';
// ===== Step 5. 좋아요 버튼을 클라이언트 컴포넌트로 =====
import LikeButton from '@/components/LikeButton';

// 카드가 받는 값: 상품 하나 (Product 모양은 types.ts 에 있어요)
type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <li className="product-card">
      <Image
        className="product-image"
        src={product.image}
        alt={product.name}
        width={400}
        height={300}
      />
      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <h2 className="product-name">{product.name}</h2>
        <p className="product-price">{formatPrice(product.price)}</p>
      </div>
      {/* Step 5 (Step 9 에서 productId 만 넘기도록 바뀌었어요) */}
      <LikeButton productId={product.id} />
    </li>
  );
}
