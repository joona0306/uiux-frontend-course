// Day 23 에서 만든 파일 그대로예요.
// useState·onClick 처럼 "사용자와 주고받는" 기능은 브라우저에서 돌아야 해요.
// 파일 맨 첫 줄에 'use client' → 이 파일은 클라이언트 컴포넌트
'use client';

// Step 5 에서는 useState 로 버튼 안에만 기억했어요. 이제는 Context 의 찜 목록을 써요.
import { useWish } from '@/context/WishContext';

// 서버 컴포넌트(ProductCard)에서 받는 값의 모양. 숫자는 서버 → 브라우저로 보낼 수 있어요
type LikeButtonProps = {
  productId: number;
};

export default function LikeButton({ productId }: LikeButtonProps) {
  const { wishIds, toggleWish } = useWish();
  const liked = wishIds.includes(productId); // 내 id 가 찜 목록에 있으면 ♥

  return (
    <button
      className="like-btn"
      type="button"
      aria-label="좋아요"
      onClick={() => toggleWish(productId)}
    >
      {liked ? '♥' : '♡'}
    </button>
  );
}
