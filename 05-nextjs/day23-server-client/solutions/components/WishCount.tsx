// ===== Step 9. 헤더에 찜 개수 보여 주기 =====
// WishProvider 안쪽 어디서든 useWish()로 같은 찜 목록을 꺼내 볼 수 있어요.
// props 로 내려받지 않아도 돼요 → 하트 버튼(카드 안)과 이 숫자(헤더)가 같은 값을 봐요.
'use client';

import { useWish } from '@/context/WishContext';

export default function WishCount() {
  const { wishIds } = useWish();

  return <span className="wish-count">♥ 찜 {wishIds.length}</span>;
}
