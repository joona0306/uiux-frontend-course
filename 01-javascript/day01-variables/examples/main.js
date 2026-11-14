// Day 01 따라 치기 완성본
// 막혔을 때 내 코드와 한 줄씩 비교하는 용도예요. 복사하지 말고 직접 쳐 보세요!

// ===== Step 1. 콘솔에 출력하기 =====
console.log('안녕하세요, JavaScript!');

// ===== Step 2. const로 변수 만들기 =====
const userName = '민지';
console.log(userName);

// ===== Step 3. let으로 바뀌는 값 만들기 =====
let cartCount = 0;
console.log('장바구니:', cartCount);

cartCount = 1; // let은 다시 쓰지 않아요. 내용물만 바꿔요.
console.log('장바구니:', cartCount);

// ===== Step 4. 자료형 =====
const productName = '린넨 셔츠'; // 문자열 (string)
const price = 39000;             // 숫자 (number) — 따옴표 없음!
const isSoldOut = false;         // 불리언 (boolean)

console.log(productName, price, isSoldOut);

// ===== Step 5. typeof로 종류 물어보기 =====
console.log(typeof productName); // string
console.log(typeof price);       // number
console.log(typeof isSoldOut);   // boolean

console.log(typeof 100);   // number
console.log(typeof '100'); // string — 따옴표가 있으면 글자!

// ===== Step 6. undefined =====
let couponCode;
console.log(couponCode); // undefined — 아직 아무것도 안 넣음

// ===== Step 7. 산술 연산자 =====
const quantity = 3;
const total = price * quantity;
console.log('합계:', total); // 합계: 117000

// ===== Step 8. 할인 가격 =====
const discountRate = 0.1;
const salePrice = price - price * discountRate; // 곱하기가 먼저
console.log('할인가:', salePrice); // 할인가: 35100

// ===== Step 9. 문자열 이어 붙이기 =====
const greeting = '안녕하세요, ' + userName + '님!';
console.log(greeting); // 안녕하세요, 민지님!

console.log(10 + 5);     // 15
console.log('10' + 5);   // 105 — 문자열이 끼면 이어 붙이기
console.log('10' + '5'); // 105

// ===== Step 10. 비교 연산자 =====
console.log(total > 100000);     // true
console.log(price === 39000);    // true
console.log(price === '39000');  // false — 숫자와 문자열은 종류가 달라요
