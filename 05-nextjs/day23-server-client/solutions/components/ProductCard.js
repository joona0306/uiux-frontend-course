// Day 23 도전 과제 정답 — 좋아요 상태를 props 로 받는 카드
// ProductBrowser(클라이언트)가 불러 쓰므로 이 파일도 브라우저에서 함께 돌아요.
import Image from 'next/image';
import { formatPrice } from '@/lib/utils';
import LikeButton from '@/components/LikeButton';

export default function ProductCard({ product, liked, onToggleLike }) {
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
      {/* 카드는 받은 값을 그대로 버튼에 전달만 해요 */}
      <LikeButton liked={liked} onToggle={onToggleLike} />
    </li>
  );
}
