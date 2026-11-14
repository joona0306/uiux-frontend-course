// ===== Step 6. ProductCard 컴포넌트로 나누기 =====
// src/utils.ts — Day 08 의 utils.js 에 타입(price: number)만 붙인 가격 모양 도구예요.
export const formatPrice = (price: number) => `${price.toLocaleString('ko-KR')}원`;
