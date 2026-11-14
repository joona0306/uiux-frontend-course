// ===== Step 8. WishContext 만들기 =====
// 찜 목록 state를 가지고, 안쪽(children) 모든 컴포넌트에 나눠 주는 컴포넌트예요.
// state 가 있으니 클라이언트 컴포넌트 → 파일 맨 첫 줄에 'use client'
'use client';

import { useState } from 'react';
import type { ReactNode } from 'react';
import { WishContext } from '@/context/WishContext';
import type { WishContextValue } from '@/context/WishContext';

type WishProviderProps = {
  children: ReactNode;
  initialWishIds: number[]; // 서버(layout)에서 읽어 넘겨 주는 처음 찜 목록
};

export default function WishProvider({ children, initialWishIds }: WishProviderProps) {
  const [wishIds, setWishIds] = useState(initialWishIds); // 처음 값이 number[] → 추론

  function toggleWish(id: number) {
    if (wishIds.includes(id)) {
      setWishIds(wishIds.filter((wishId) => wishId !== id)); // 있으면 빼기
    } else {
      setWishIds([...wishIds, id]); // 없으면 더하기
    }
  }

  // satisfies: "이 객체는 WishContextValue 약속을 지켜야 해요" 라고 검사만 해요 (타입을 바꾸지는 않아요)
  const value = { wishIds, toggleWish } satisfies WishContextValue;

  return <WishContext value={value}>{children}</WishContext>;
}
