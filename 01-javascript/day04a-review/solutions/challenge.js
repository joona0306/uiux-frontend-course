// JS 복습 ① 도전 과제 정답 예시 — 장바구니 함수 세트
// products, formatPrice 는 data.js 와 exercise.js 에서 이미 만들었으니 그대로 써요.

// 1. 원래 배열을 고치지 않고 "새 배열"을 돌려줘요 (Day 04 Step 16 과 같은 생각)
function addToCart(items, productId) {
  const existing = items.find((item) => item.productId === productId);

  if (existing !== undefined) {
    // 이미 있으면: 그 줄만 quantity + 1 한 복사본, 나머지는 그대로
    return items.map((item) =>
      item.productId === productId ? { ...item, quantity: item.quantity + 1 } : item
    );
  }
  // 처음이면: 기존 줄을 펼쳐 넣고 끝에 새 줄 추가
  return [...items, { productId: productId, quantity: 1 }];
}

// 2. 줄마다 상품을 찾아 가격 × 수량을 더해요
function getCartTotal(items) {
  let sum = 0;
  for (const item of items) {
    const product = products.find((product) => product.id === item.productId);
    sum += product.price * item.quantity;
  }
  return sum;
}

// 3. 출력만 하는 함수라 return 은 없어도 돼요
function printReceipt(items) {
  items.forEach((item) => {
    const product = products.find((product) => product.id === item.productId);
    console.log(`${product.name} x ${item.quantity} = ${formatPrice(product.price * item.quantity)}`);
  });

  const cartTotal = getCartTotal(items);
  const fee = cartTotal >= 50000 ? 0 : 3000;
  console.log(`상품 합계: ${formatPrice(cartTotal)}`);
  console.log(`배송비: ${formatPrice(fee)}`);
  console.log(`결제 금액: ${formatPrice(cartTotal + fee)}`);
}

// 4. 확인 — addToCart 가 새 배열을 돌려주니, let 상자에 "다시 넣기"
let myCart = [];
myCart = addToCart(myCart, 8);
myCart = addToCart(myCart, 8);
myCart = addToCart(myCart, 2);
printReceipt(myCart);

console.log('---');

const smallCart = addToCart([], 7);
printReceipt(smallCart);

// 원본이 안 바뀌는지도 확인
const before = [{ productId: 8, quantity: 1 }];
const after = addToCart(before, 8);
console.log(before[0].quantity, after[0].quantity); // 1 2
