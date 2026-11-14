// src/utils.ts — Day 08 의 utils.js 와 같은 가격 모양 도구예요. 매개변수에 타입(: number)만 붙었어요.
export const formatPrice = (price: number) => `${price.toLocaleString('ko-KR')}원`;
