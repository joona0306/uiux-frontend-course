// 상품 카드. ProductBrowser(클라이언트)와 검색 페이지(서버) 두 곳에서 써요.
import Image from 'next/image';
// ===== Step 2. 카드에서 상세로 연결하기 =====
import Link from 'next/link';
import { formatPrice } from '@/lib/utils';
import type { Product } from '@/types';
import LikeButton from '@/components/LikeButton';

// 카드가 받는 값: 상품 하나
type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <li className="product-card">
      {/* ===== Step 2. 카드에서 상세로 연결하기 ===== */}
      {/* 사진과 글만 링크로 감싸요. 하트 버튼은 링크 밖에 (Day 17) */}
      <Link className="card-link" href={`/products/${product.id}`}>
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
      </Link>
      <LikeButton productId={product.id} />
    </li>
  );
}
