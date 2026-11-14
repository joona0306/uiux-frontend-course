import Image from 'next/image';
import type { Product } from '@/types';

// Figma ProductCard 컴포넌트 ↔ props (Day 26)
//   image / category(Tag) / name / price 레이어 → product 객체의 같은 이름 필드
//   좋아요 상태(♡/♥) → liked, 누르면 onToggleLike
// 'use client' 가 없어도 돼요: 이 파일은 state 없이 받은 값만 그려요. (부모 ProductBrowser 가 클라이언트라 함께 브라우저로 가요)
type ProductCardProps = {
  product: Product;
  liked: boolean;
  onToggleLike: () => void;
  isFirst?: boolean;
};

export default function ProductCard({ product, liked, onToggleLike, isFirst = false }: ProductCardProps) {
  return (
    <article className="relative flex h-full flex-col overflow-hidden rounded-lg border border-border bg-surface">
      <Image
        src={product.image}
        alt={product.name}
        width={400}
        height={300}
        // 1열(100vw) → 2열(50vw) → 3열(33vw) (R02 Step 5)
        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
        // 첫 카드 사진은 첫 화면에서 가장 큰 그림(LCP)이라 먼저 받아요 (R02 Step 4). 나머지는 기본(lazy)
        loading={isFirst ? 'eager' : 'lazy'}
        fetchPriority={isFirst ? 'high' : undefined}
        className="aspect-[4/3] w-full object-cover"
      />
      <div className="flex flex-1 flex-col items-start gap-xs p-md">
        <span className="rounded-full bg-primary-subtle px-sm py-xs text-caption font-bold text-primary">
          {product.category}
        </span>
        <h2 className="text-title font-bold">{product.name}</h2>
        <p className="text-body">{product.price.toLocaleString()}원</p>
      </div>
      {/* 아이콘 버튼: 이름(aria-label)과 켜짐 상태(aria-pressed), 누르기 쉬운 44px (R01·R02) */}
      <button
        type="button"
        onClick={onToggleLike}
        aria-label={`${product.name} 좋아요`}
        aria-pressed={liked}
        className="absolute right-sm top-sm flex size-11 items-center justify-center rounded-full bg-surface text-title text-primary shadow-sm"
      >
        {liked ? '♥' : '♡'}
      </button>
    </article>
  );
}
