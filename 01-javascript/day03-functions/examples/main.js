// Day 03 따라 치기 완성본
// 막혔을 때 내 코드와 한 줄씩 비교하는 용도예요. 복사하지 말고 직접 쳐 보세요!

// ===== Step 1. 함수 만들고 부르기 =====
function sayHello() {
  console.log('안녕하세요!');
}

sayHello();
sayHello(); // 만들어 둔 함수는 몇 번이든 부를 수 있어요

// ===== Step 2. 매개변수로 값 넘기기 =====
function greet(name) {
  console.log('안녕하세요, ' + name + '님!');
}

greet('민지'); // 안녕하세요, 민지님!
greet('지수'); // 안녕하세요, 지수님!

// ===== Step 3. return으로 결과 돌려받기 =====
function calcTotal(price, quantity) {
  return price * quantity;
}

const total = calcTotal(39000, 3);
console.log('합계:', total);                     // 합계: 117000
console.log('다른 합계:', calcTotal(59000, 2));  // 다른 합계: 118000

// ===== Step 4. return이 없으면? =====
function calcTotalNoReturn(price, quantity) {
  price * quantity; // 계산은 하지만 돌려주지 않아요
}

console.log(calcTotalNoReturn(39000, 3)); // undefined

// ===== Step 5. 백틱으로 문장 만들기 =====
const userName = '민지';
const itemCount = 3;

console.log(`안녕하세요, ${userName}님!`);           // 안녕하세요, 민지님!
console.log(`장바구니에 ${itemCount}개가 담겼어요.`); // 장바구니에 3개가 담겼어요.

// ===== Step 6. ${} 안에 계산식 넣기 =====
console.log(`합계는 ${total}원이에요.`);                       // 합계는 117000원이에요.
console.log(`2개 사면 ${calcTotal(39000, 2)}원`);               // 2개 사면 78000원
console.log(`무료 배송인가요? ${total >= 50000 ? '네' : '아니요'}`); // 무료 배송인가요? 네

// ===== Step 7. 화살표 함수로 바꿔 쓰기 =====
const calcTotalArrow = (price, quantity) => {
  return price * quantity;
};

console.log(calcTotalArrow(39000, 3)); // 117000

// ===== Step 8. 한 줄이면 더 짧게 =====
const double = (number) => number * 2;
const makeLabel = (name, price) => `${name} - ${price}원`;

console.log(double(5));                       // 10
console.log(makeLabel('린넨 셔츠', 39000));   // 린넨 셔츠 - 39000원

// ===== Step 9. 밖의 변수, 안의 변수 =====
const shopName = 'MY SHOP';

function printWelcome() {
  const message = `${shopName}에 오신 것을 환영해요!`; // 밖의 shopName은 안에서 쓸 수 있어요
  console.log(message);
}

printWelcome(); // MY SHOP에 오신 것을 환영해요!
// console.log(message); ← 함수 밖에서는 message를 쓸 수 없어요 (ReferenceError)

// ===== Step 10. 가격 포맷 함수 =====
const formatPrice = (price) => `${price.toLocaleString('ko-KR')}원`;

console.log(formatPrice(39000));   // 39,000원
console.log(formatPrice(1250000)); // 1,250,000원
console.log(formatPrice(total));   // 117,000원

// ===== Step 11. 함수끼리 함께 쓰기 =====
const getSalePrice = (price, rate) => price - price * rate;

const salePrice = getSalePrice(49000, 0.2);
console.log(`오버핏 니트 할인가: ${formatPrice(salePrice)}`); // 오버핏 니트 할인가: 39,200원
