// Day 01 도전 과제 정답 예시

// 1. 상품 2개
const itemName1 = '린넨 셔츠';
const itemPrice1 = 39000;
const itemQty1 = 1;

const itemName2 = '캔버스 스니커즈';
const itemPrice2 = 59000;
const itemQty2 = 1;

// 2. 전체 합계 — 곱하기가 더하기보다 먼저 계산돼요
const total = itemPrice1 * itemQty1 + itemPrice2 * itemQty2;
console.log(itemName1 + ', ' + itemName2 + ' 합계:', total); // 98000

// 3. 무료 배송 여부
const freeShipping = total >= 50000;
console.log('무료 배송인가요?', freeShipping); // true

// 4. 배송비 포함 금액 (아직 if를 안 배워서, 배송비를 붙인 금액을 따로 출력만 해요)
const shippingFee = 3000;
const totalWithShipping = total + shippingFee;
console.log('배송비 포함 금액:', totalWithShipping); // 101000

// 다음 시간에 if를 배우면 "무료 배송이면 total, 아니면 total + 3000" 을 만들 수 있어요!
