// Day 03 도전 과제 정답 예시
// exercise.js에서 만든 formatPrice, getShippingFee를 그대로 불러 써요. (같은 페이지라 이름을 같이 써요)

// 회원 할인 금액만 따로 구하는 작은 함수 — calcOrder와 printReceipt 둘 다 쓰려고 분리했어요
const getMemberDiscount = (amount, isMember) => isMember ? amount * 0.1 : 0;

// 1. 최종 결제 금액 계산
function calcOrder(price, quantity, isMember) {
  const amount = price * quantity;                         // 상품 금액
  const discounted = amount - getMemberDiscount(amount, isMember); // 할인 후 금액
  return discounted + getShippingFee(discounted);          // 배송비 기준은 할인 "후" 금액
}

console.log(calcOrder(39000, 2, true));  // 70200
console.log(calcOrder(29000, 1, false)); // 32000

// 2. 영수증 출력 — 출력만 하고 돌려주는 값은 없어요(return 없음)
function printReceipt(name, price, quantity, isMember) {
  const amount = price * quantity;
  const discount = getMemberDiscount(amount, isMember);
  const shippingFee = getShippingFee(amount - discount);

  console.log('=== 주문 영수증 ===');
  console.log(`상품: ${name} x ${quantity}`);
  console.log(`상품 금액: ${formatPrice(amount)}`);
  console.log(`회원 할인: -${formatPrice(discount)}`);
  console.log(`배송비: ${formatPrice(shippingFee)}`);
  console.log(`결제 금액: ${formatPrice(calcOrder(price, quantity, isMember))}`);
}

printReceipt('린넨 셔츠', 39000, 2, true);
printReceipt('캔버스 토트백', 29000, 1, false); // 회원이 아니면 "회원 할인: -0원"으로 나와요. 그대로 둬도 괜찮아요.
