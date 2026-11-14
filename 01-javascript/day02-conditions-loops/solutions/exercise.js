// Day 02 기본 과제 정답 예시
const cartTotal = 42000;  // 장바구니 합계
const point = 3200;       // 내 적립 포인트
const isMember = true;    // 회원인지

// TODO 1. 조건이 true면 if 블록, false면 else 블록 중 하나만 실행돼요
if (cartTotal >= 50000) {
  console.log('무료 배송');
} else {
  console.log('배송비 3,000원');
}

// TODO 2. 삼항: 조건 ? 참일 때 값 : 거짓일 때 값 — 값을 변수에 바로 넣을 때 편해요
const shippingFee = cartTotal >= 50000 ? 0 : 3000;
const payAmount = cartTotal + shippingFee;
console.log('결제 금액:', payAmount); // 결제 금액: 45000

// TODO 3. 큰 기준(5000)부터 검사해야 해요.
// 1000을 먼저 검사하면 6000점도 'GOLD'에서 멈춰 버려요.
let memberLevel;

if (point >= 5000) {
  memberLevel = 'VIP';
} else if (point >= 1000) {
  memberLevel = 'GOLD';
} else {
  memberLevel = 'BASIC';
}

console.log('회원 등급:', memberLevel); // 회원 등급: GOLD

// TODO 4. && 는 양쪽이 모두 true일 때만 true
if (isMember && cartTotal >= 30000) {
  console.log('쿠폰 사용 가능');
}

// TODO 5. i가 1부터 9까지 1씩 커지며 9번 반복
for (let i = 1; i <= 9; i++) {
  console.log('3 x ' + i + ' = ' + 3 * i);
}

// TODO 6. 반복 안에 if를 넣으면 "조건에 맞는 것만" 골라낼 수 있어요
for (let i = 1; i <= 20; i++) {
  if (i % 3 === 0) {
    console.log(i);
  }
}
