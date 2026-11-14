// Day 04 기본 과제 정답 예시

const products = [
  { id: 1, name: '린넨 셔츠', category: '상의', price: 39000, image: 'images/shirt.png', liked: false },
  { id: 2, name: '오버핏 니트', category: '상의', price: 49000, image: 'images/knit.png', liked: false },
  { id: 3, name: '와이드 데님', category: '하의', price: 59000, image: 'images/denim.png', liked: false },
  { id: 4, name: '코튼 치노 팬츠', category: '하의', price: 45000, image: 'images/chino.png', liked: false },
  { id: 5, name: '캔버스 스니커즈', category: '신발', price: 59000, image: 'images/sneakers.png', liked: false },
  { id: 6, name: '레더 로퍼', category: '신발', price: 89000, image: 'images/loafer.png', liked: false },
  { id: 7, name: '미니 크로스백', category: '가방', price: 35000, image: 'images/crossbag.png', liked: false },
  { id: 8, name: '캔버스 토트백', category: '가방', price: 29000, image: 'images/tote.png', liked: false }
];

// TODO 1. 숫자.toLocaleString('ko-KR') → 천 단위 쉼표가 들어간 문자열
const formatPrice = (price) => `${price.toLocaleString('ko-KR')}원`;
console.log(formatPrice(39000)); // 39,000원

// TODO 2. for...of는 배열의 "값"(상품 객체)을 하나씩 꺼내 줘요
// 블록 안에서 만든 name, category, price는 한 바퀴마다 새로 만들어지는 이름이라 const로 괜찮아요
for (const product of products) {
  const { name, category, price } = product;
  console.log(`${name} (${category}) ${formatPrice(price)}`);
}

// TODO 3. filter는 조건이 true인 것만 모은 "새 배열"을 돌려줘요
const shoes = products.filter((product) => product.category === '신발');
console.log('신발 상품 수:', shoes.length); // 신발 상품 수: 2

// TODO 4. map은 하나하나를 바꾼 결과로 "같은 개수의 새 배열"을 만들어요
const productNames = products.map((product) => product.name);
console.log(productNames);

// TODO 5. find는 조건에 맞는 "첫 번째 하나"만 돌려줘요 (배열이 아니라 객체 하나)
const foundProduct = products.find((product) => product.id === 7);
console.log('찾은 상품:', foundProduct.name); // 찾은 상품: 미니 크로스백

// TODO 6. filter의 결과도 배열이니 바로 map을 이어 쓸 수 있어요
const expensiveProducts = products.filter((product) => product.price >= 50000);
const expensiveNames = expensiveProducts.map((product) => product.name);
console.log(expensiveNames); // ['와이드 데님', '캔버스 스니커즈', '레더 로퍼']

// TODO 7. { ...원본, 바꿀필드: 새값 } — 뒤에 쓴 값이 앞의 값을 덮어써요
// 원본을 직접 고치지 않고 "바뀐 복사본"을 만드는 방식은 React에서 그대로 써요
const likedProduct = { ...products[1], liked: true };
console.log(likedProduct.liked, products[1].liked); // true false
