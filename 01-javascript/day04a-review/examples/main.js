// JS 복습 ① 따라 치기 완성본
// 막혔을 때 내 코드와 한 줄씩 비교하는 용도예요. 복사하지 말고 직접 쳐 보세요!
// products 배열은 data.js 에 들어 있어요. (index.html 에서 data.js 를 main.js 보다 먼저 연결)

// ===== Step 1. 문자열과 숫자 섞기 =====
console.log('3' + 4 + 5);    // 345  — 왼쪽부터: '3' + 4 = '34' (글자), '34' + 5 = '345'
console.log(3 + 4 + '5');    // 75   — 3 + 4 = 7 (숫자) 먼저, 7 + '5' = '75'
console.log(typeof '39000'); // string — 따옴표가 있으면 글자
console.log(10 % 4);         // 2    — 10을 4로 나눈 나머지

// ===== Step 2. 조건 고르기 =====
const cartTotal = 48000;
const isMember = false;

if (cartTotal >= 50000 || isMember) {
  console.log('무료 배송');
} else {
  console.log('배송비 3,000원'); // ← 둘 다 false 라서 여기
}
console.log(cartTotal >= 30000 && !isMember ? '쿠폰 가능' : '쿠폰 불가'); // 쿠폰 가능

// ===== Step 3. 반복 세기 =====
let count = 0;
for (let i = 1; i <= 10; i++) {
  if (i % 3 === 0) {
    count += 1; // 3, 6, 9 일 때만
  }
}
console.log('3의 배수 개수:', count); // 3의 배수 개수: 3

let stock = 5;
while (stock > 2) {
  stock = stock - 2; // 5 → 3 → 1
}
console.log('남은 재고:', stock); // 남은 재고: 1

// ===== Step 4. 함수가 돌려주는 값 =====
function getShippingFee(total) {
  if (total >= 50000) {
    return 0; // return 을 만나면 함수는 여기서 끝나요
  }
  return 3000;
}
console.log(getShippingFee(50000), getShippingFee(49999)); // 0 3000

const doubleWrong = (number) => { number * 2; }; // 중괄호를 쓰고 return 을 빠뜨림
console.log(doubleWrong(5)); // undefined

const label = '전체';
function getLabel() {
  const label = '상의'; // 함수 안에서 새로 만든 같은 이름 — 밖의 label 과는 다른 상자 (스코프)
  return label;
}
console.log(getLabel(), label); // 상의 전체

// ===== Step 5. 배열 메서드 결과 =====
const numbers = [10, 20, 30];
console.log(numbers[numbers.length - 1]);           // 30 — 마지막 번호는 length - 1
console.log(numbers.map((number) => number / 10));  // [1, 2, 3]
console.log(numbers.filter((number) => number > 15).length); // 2
console.log(numbers.find((number) => number > 100)); // undefined — 못 찾으면 undefined

// ===== Step 6. 상품 데이터 꺼내기 =====
const formatPrice = (price) => `${price.toLocaleString('ko-KR')}원`;

const bottomPrices = products
  .filter((product) => product.category === '하의')
  .map((product) => product.price);
console.log(bottomPrices); // [59000, 45000]

console.log(products.find((product) => product.price === 59000).name); // 와이드 데님 — 맞는 것 중 "첫 번째"

const { name, price } = products[6];
console.log(`${name}: ${formatPrice(price)}`); // 미니 크로스백: 35,000원

// ===== Step 7. 복사본과 이름표 =====
const original = { name: '린넨 셔츠', liked: false };
const copied = { ...original, liked: true }; // 전개 연산자 → 새 객체
const sameBox = original;                    // 복사가 아니라 "같은 객체에 이름표를 하나 더" 붙인 것

sameBox.liked = true;
console.log(original.liked, copied.liked); // true true — sameBox 를 고쳤더니 original 도 바뀌었어요

// ===== Step 8. 장바구니 데이터 만들기 =====
// 장바구니에는 상품 정보 전체가 아니라 "몇 번 상품을 몇 개"만 담아요
const cartItems = [
  { productId: 1, quantity: 2 },
  { productId: 7, quantity: 1 }
];
console.log('장바구니 줄 수:', cartItems.length); // 장바구니 줄 수: 2

// ===== Step 9. 상품 정보 붙이기 =====
const cartLines = cartItems.map((item) => {
  const product = products.find((product) => product.id === item.productId);
  return {
    name: product.name,
    quantity: item.quantity,
    lineTotal: product.price * item.quantity
  };
});
console.log(cartLines[0]); // { name: '린넨 셔츠', quantity: 2, lineTotal: 78000 }

// ===== Step 10. 줄마다 출력하기 =====
cartLines.forEach((line) => {
  console.log(`${line.name} x ${line.quantity} = ${formatPrice(line.lineTotal)}`);
});
// 린넨 셔츠 x 2 = 78,000원
// 미니 크로스백 x 1 = 35,000원

// ===== Step 11. 합계와 배송비 =====
let subtotal = 0; // 더해 갈 상자는 반복 "밖"에
for (const line of cartLines) {
  subtotal += line.lineTotal;
}

const shippingFee = getShippingFee(subtotal); // Step 4 에서 만든 함수를 다시 써요
console.log(`상품 합계: ${formatPrice(subtotal)}`);       // 상품 합계: 113,000원
console.log(`배송비: ${formatPrice(shippingFee)}`);       // 배송비: 0원
console.log(`결제 금액: ${formatPrice(subtotal + shippingFee)}`); // 결제 금액: 113,000원
