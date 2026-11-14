// Day 04 따라 치기 완성본
// 막혔을 때 내 코드와 한 줄씩 비교하는 용도예요. 복사하지 말고 직접 쳐 보세요!
// (단, Step 5에서 `const products = [`, id 1·2 줄, 마지막 `];`는 직접 치고, id 3~8 여섯 줄은 여기서 복사해도 돼요.)

// ===== Step 1. 배열 만들기 =====
const categories = ['상의', '하의', '신발', '가방'];

console.log(categories);        // ['상의', '하의', '신발', '가방']
console.log(categories[0]);     // 상의 — 번호는 0부터!
console.log(categories[3]);     // 가방
console.log(categories.length); // 4

// ===== Step 2. 배열에 추가하기 =====
const cart = [];

cart.push('린넨 셔츠');
cart.push('와이드 데님');
console.log(cart);        // ['린넨 셔츠', '와이드 데님']
console.log(cart.length); // 2

// ===== Step 3. 객체 만들기 =====
const shirt = {
  id: 1,
  name: '린넨 셔츠',
  category: '상의',
  price: 39000,
  image: 'images/shirt.jpg',
  liked: false
};

console.log(shirt.name);  // 린넨 셔츠
console.log(shirt.price); // 39000

// ===== Step 4. 객체 값 바꾸기 =====
console.log('바꾸기 전:', shirt.liked); // 바꾸기 전: false
shirt.liked = true;                     // const여도 "안의 값"은 바꿀 수 있어요
console.log('바꾼 후:', shirt.liked);   // 바꾼 후: true

// ===== Step 5. 상품 목록 데이터 만들기 =====
// docs/shared/products-js.json 과 같은 데이터예요. (필드 이름 그대로)
const products = [
  { id: 1, name: '린넨 셔츠', category: '상의', price: 39000, image: 'images/shirt.jpg', liked: false },
  { id: 2, name: '오버핏 니트', category: '상의', price: 49000, image: 'images/knit.jpg', liked: false },
  { id: 3, name: '와이드 데님', category: '하의', price: 59000, image: 'images/denim.jpg', liked: false },
  { id: 4, name: '코튼 치노 팬츠', category: '하의', price: 45000, image: 'images/chino.jpg', liked: false },
  { id: 5, name: '캔버스 스니커즈', category: '신발', price: 59000, image: 'images/sneakers.jpg', liked: false },
  { id: 6, name: '레더 로퍼', category: '신발', price: 89000, image: 'images/loafer.jpg', liked: false },
  { id: 7, name: '미니 크로스백', category: '가방', price: 35000, image: 'images/crossbag.jpg', liked: false },
  { id: 8, name: '캔버스 토트백', category: '가방', price: 29000, image: 'images/tote.jpg', liked: false }
];

console.log(products.length);   // 8
console.log(products[0].name);  // 린넨 셔츠
console.log(products[7].price); // 29000

// ===== Step 6. for...of로 하나씩 꺼내기 =====
const formatPrice = (price) => `${price.toLocaleString('ko-KR')}원`; // Day 03에서 만든 함수

for (const product of products) {
  console.log(`${product.name} - ${formatPrice(product.price)}`);
}

let totalPrice = 0;

for (const product of products) {
  totalPrice += product.price;
}

console.log('전체 상품 가격 합:', formatPrice(totalPrice)); // 전체 상품 가격 합: 404,000원

// ===== Step 7. 객체 구조 분해 =====
const { category, liked } = shirt; // shirt.category, shirt.liked 를 같은 이름의 변수로 꺼내기

console.log(category, liked); // 상의 true (Step 4에서 true로 바꿨어요)

// ===== Step 8. 배열 구조 분해 =====
const [firstCategory, secondCategory] = categories; // 순서대로 꺼내기

console.log(firstCategory, secondCategory); // 상의 하의

// ===== Step 9. 매개변수에서 구조 분해 =====
const makeCardText = ({ name, category, price }) => `[${category}] ${name} ${formatPrice(price)}`;

console.log(makeCardText(products[0])); // [상의] 린넨 셔츠 39,000원
console.log(makeCardText(products[5])); // [신발] 레더 로퍼 89,000원

// ===== Step 10. 전개 연산자로 배열 복사·추가 =====
const newCategories = [...categories, '액세서리'];

console.log(newCategories);                          // ['상의', '하의', '신발', '가방', '액세서리']
console.log(categories.length, newCategories.length); // 4 5 — 원래 배열은 그대로

// ===== Step 11. 전개 연산자로 객체 복사·수정 =====
const likedKnit = { ...products[1], liked: true }; // 다 복사하고 liked만 덮어쓰기

console.log(likedKnit.name, likedKnit.liked);     // 오버핏 니트 true
console.log(products[1].name, products[1].liked); // 오버핏 니트 false — 원본은 그대로

// ===== Step 12. forEach로 하나씩 실행 =====
products.forEach((product, index) => {
  console.log(`${index + 1}. ${product.name}`);
});

// ===== Step 13. map으로 바꾼 새 배열 만들기 =====
const productNames = products.map((product) => product.name);
console.log(productNames); // 이름 8개가 든 새 배열

const cardTexts = products.map((product) => makeCardText(product));
console.log(cardTexts[2]); // [하의] 와이드 데님 59,000원

// ===== Step 14. filter로 거른 새 배열 만들기 =====
const tops = products.filter((product) => product.category === '상의');
console.log(tops.length); // 2

const cheapProducts = products.filter((product) => product.price < 40000);
console.log(cheapProducts.map((product) => product.name)); // ['린넨 셔츠', '미니 크로스백', '캔버스 토트백']

const searchResult = products.filter((product) => product.name.includes('캔버스'));
console.log(searchResult.map((product) => product.name)); // ['캔버스 스니커즈', '캔버스 토트백']

// ===== Step 15. find로 하나 찾기 =====
const found = products.find((product) => product.id === 3);
console.log(found.name); // 와이드 데님

const notFound = products.find((product) => product.id === 99);
console.log(notFound); // undefined — 못 찾으면 undefined

// ===== Step 16. 모아서 쓰기 — 좋아요 토글 =====
const toggledProducts = products.map((product) => {
  if (product.id === 5) {
    return { ...product, liked: !product.liked }; // 5번만 liked를 뒤집은 "새 객체"
  }
  return product; // 나머지는 그대로
});

console.log(toggledProducts[4].name, toggledProducts[4].liked); // 캔버스 스니커즈 true
console.log(products[4].name, products[4].liked);               // 캔버스 스니커즈 false — 원본은 그대로
