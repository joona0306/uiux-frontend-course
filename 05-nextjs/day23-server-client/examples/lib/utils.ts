// ===== Step 2. 서버에서 상품 데이터 읽기 =====
// lib/utils.ts — Day 08·16 의 formatPrice 와 똑같은 가격 모양 도구예요. (price 에 : number 만 붙었어요)
// 39000 → '39,000원'. 'ko-KR' 을 꼭 넣어 서버와 브라우저의 숫자 표기를 같게 해요.
export const formatPrice = (price: number) => `${price.toLocaleString('ko-KR')}원`;
