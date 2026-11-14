// JS 복습 ① 기본 과제 정답 예시

// TODO 1. 숫자.toLocaleString('ko-KR') → 천 단위 쉼표가 들어간 문자열 (Day 03)
const formatPrice = (price) => `${price.toLocaleString('ko-KR')}원`;
console.log(formatPrice(89000)); // 89,000원

// TODO 2. forEach 로 카테고리를 하나씩 꺼내고, 그 카테고리로 filter → length 가 개수
const categories = ['상의', '하의', '신발', '가방'];
categories.forEach((category) => {
  const count = products.filter((product) => product.category === category).length;
  console.log(`${category}: ${count}개`);
});

// TODO 3. 더해 갈 상자는 반복 "밖"에 0 으로 (Day 02 Step 9)
let totalPrice = 0;
for (const product of products) {
  totalPrice += product.price;
}
const averagePrice = totalPrice / products.length; // 404000 ÷ 8 = 50500
console.log(`평균 가격: ${formatPrice(averagePrice)}`);

// TODO 4. "지금까지 본 것 중 가장 비싼 것"을 기억해 두고, 더 비싼 게 나오면 바꿔요
let mostExpensive = products[0];
for (const product of products) {
  if (product.price > mostExpensive.price) {
    mostExpensive = product;
  }
}
console.log(`가장 비싼 상품: ${mostExpensive.name} (${formatPrice(mostExpensive.price)})`);

// TODO 5. filter 로 고르고 → map 으로 바꾼 "복사본"을 만들어요. 원본은 그대로예요.
const saleProducts = products
  .filter((product) => product.price < 40000)
  .map((product) => ({ ...product, price: product.price - product.price * 0.2 }));
// ↑ 화살표 함수에서 객체를 바로 돌려줄 때는 ({ ... }) 처럼 괄호로 감싸요 (Day 04 Step 16)

saleProducts.forEach((product) => {
  console.log(`${product.name} ${formatPrice(product.price)}`);
});

// TODO 6. 전개 연산자로 만든 건 새 객체라서 원본 가격은 39000 그대로
console.log(products[0].price, saleProducts[0].price); // 39000 31200
