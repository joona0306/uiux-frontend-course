// Day 03 기본 과제 정답 예시

// TODO 1. 함수 선언식 — function 이름(매개변수) { return 값; }
// toLocaleString('ko-KR')은 숫자에 한국식 천 단위 쉼표를 넣은 "문자열"을 돌려줘요.
function formatPrice(price) {
  return `${price.toLocaleString('ko-KR')}원`;
}

console.log(formatPrice(39000)); // 39,000원

// TODO 2. 화살표 함수 + 삼항 — 한 줄이라 { return } 없이 바로 값을 돌려줘요
const getShippingFee = (total) => total >= 50000 ? 0 : 3000;

console.log(getShippingFee(98000)); // 0
console.log(getShippingFee(42000)); // 3000

// TODO 3. 퍼센트 숫자(20)를 받으니 100으로 나눠서 비율로 만들어요
function getDiscountedPrice(price, percent) {
  return price - (price * percent) / 100;
}

console.log(getDiscountedPrice(49000, 20)); // 39200

// TODO 4. 백틱 안의 ${ } 자리에 매개변수 값이 들어가요
const makeCartMessage = (name, quantity) => `${name} ${quantity}개를 장바구니에 담았어요.`;

console.log(makeCartMessage('린넨 셔츠', 2)); // 린넨 셔츠 2개를 장바구니에 담았어요.

// TODO 5. 작은 함수를 조립해서 큰 계산을 해요
// 각 함수가 한 가지 일만 하니, 규칙이 바뀌면(예: 무료 배송 기준) 그 함수만 고치면 돼요.
const knitSalePrice = getDiscountedPrice(49000, 20);              // 39200
const finalPrice = knitSalePrice + getShippingFee(knitSalePrice); // 39200 + 3000
console.log(`최종 결제 금액: ${formatPrice(finalPrice)}`);        // 최종 결제 금액: 42,200원
