// ===== Step 8. WishContext 만들기 =====
// 여러 컴포넌트(하트 버튼, 헤더의 찜 개수)가 함께 쓰는 "찜 목록"을 한곳에 두는 Context예요.
// Day 17 의 CartContext 와 같은 모양이에요.
import { createContext, useContext } from 'react';

// 이 Context로 나눠 줄 값의 모양
export type WishContextValue = {
  wishIds: number[]; // 찜한 상품의 id 들
  toggleWish: (id: number) => void; // 찜 켜기/끄기
};

// 처음값 null: Provider 밖에서는 "값이 없음". 그래서 타입은 WishContextValue | null
export const WishContext = createContext<WishContextValue | null>(null);

// 꺼내 쓰는 훅. null이면(= Provider로 안 감쌌으면) 바로 알려 주고 멈춰요.
// 이 if 아래에서는 TS가 context를 WishContextValue로 알아요(좁히기).
export function useWish() {
  const context = useContext(WishContext);
  if (!context) {
    throw new Error('useWish는 WishProvider 안에서만 쓸 수 있어요.');
  }
  return context;
}
