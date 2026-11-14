// Day 02 따라 치기 완성본
// 막혔을 때 내 코드와 한 줄씩 비교하는 용도예요. 복사하지 말고 직접 쳐 보세요!

// ===== Step 1. if로 무료 배송 알리기 =====
const total = 98000;

if (total >= 50000) {
  console.log('무료 배송이에요!');
}

// ===== Step 2. else로 배송비 정하기 =====
let shippingFee;

if (total >= 50000) {
  shippingFee = 0;
} else {
  shippingFee = 3000;
}

const payAmount = total + shippingFee;
console.log('배송비:', shippingFee);   // 배송비: 0
console.log('결제 금액:', payAmount);  // 결제 금액: 98000

// ===== Step 3. else if로 점수 → 등급 매기기 =====
const score = 85;
let grade;

if (score >= 90) {
  grade = 'A';
} else if (score >= 80) {
  grade = 'B';
} else if (score >= 70) {
  grade = 'C';
} else {
  grade = 'F';
}

console.log(score + '점은 ' + grade + '등급'); // 85점은 B등급

// ===== Step 4. 논리 연산자 &&, ||, ! =====
const isMember = true;
const hasCoupon = false;

console.log(isMember && hasCoupon); // false — 둘 다 true여야 true
console.log(isMember || hasCoupon); // true  — 하나만 true여도 true
console.log(!hasCoupon);            // true  — 뒤집기

// ===== Step 5. 조건과 논리 연산자 함께 쓰기 =====
if (isMember && total >= 30000) {
  console.log('회원 쿠폰을 쓸 수 있어요.');
}

if (!isMember) {
  console.log('회원 가입하면 쿠폰을 드려요.');
}

// ===== Step 6. 삼항 연산자로 짧게 쓰기 =====
const fee = total >= 50000 ? 0 : 3000;
console.log('삼항으로 구한 배송비:', fee); // 삼항으로 구한 배송비: 0

const isSoldOut = false;
const stockText = isSoldOut ? '품절' : '구매 가능';
console.log(stockText); // 구매 가능

// ===== Step 7. for로 여러 번 반복하기 =====
for (let i = 1; i <= 5; i++) {
  console.log(i + '번째 반복');
}

// ===== Step 8. for로 구구단 2단 만들기 =====
const dan = 2;

for (let i = 1; i <= 9; i++) {
  console.log(dan + ' x ' + i + ' = ' + dan * i); // 곱하기가 먼저 계산돼요
}

// ===== Step 9. 반복하며 더하기 =====
let sum = 0;

for (let i = 1; i <= 10; i++) {
  sum += i; // sum = sum + i 와 같아요
}

console.log('1부터 10까지 합:', sum); // 1부터 10까지 합: 55

// ===== Step 10. 반복 안에서 조건 걸기 =====
for (let i = 1; i <= 10; i++) {
  if (i % 2 === 0) {
    console.log('짝수:', i);
  }
}

// ===== Step 11. while 맛보기 =====
let stock = 3;

while (stock > 0) {
  console.log('남은 재고:', stock);
  stock = stock - 1; // 이 줄이 없으면 영원히 반복돼요!
}

console.log('품절!');
