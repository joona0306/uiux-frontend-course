// Day 04 도전 과제 정답 예시
// exercise.js의 products, formatPrice를 그대로 써요. (같은 페이지라 이름을 같이 써요)

// 1. '전체'면 원래 배열, 아니면 filter로 거른 새 배열
const getProductsByCategory = (category) => {
  if (category === '전체') {
    return products;
  }
  return products.filter((product) => product.category === category);
};

console.log(getProductsByCategory('하의').length); // 2
console.log(getProductsByCategory('전체').length); // 8

// 2. includes는 "그 글자가 들어 있니?"에 true/false로 답해요
const searchProducts = (keyword) => products.filter((product) => product.name.includes(keyword));

console.log(searchProducts('니트').map((product) => product.name)); // ['오버핏 니트']
console.log(searchProducts('백').map((product) => product.name));   // ['미니 크로스백', '캔버스 토트백']

// 3. map으로 새 배열을 만들고, 해당 id만 전개 연산자로 "바뀐 복사본"을 넣어요
// 원본 객체를 직접 고치지(product.liked = ...) 않으니 products는 그대로예요
const toggleLike = (list, id) => {
  return list.map((product) => {
    if (product.id === id) {
      return { ...product, liked: !product.liked };
    }
    return product;
  });
};

console.log(toggleLike(products, 1)[0].liked, products[0].liked); // true false

// 4. 앞의 결과를 다음 toggleLike에 넣어 두 번 누른 효과
const afterFirstLike = toggleLike(products, 1);
const afterSecondLike = toggleLike(afterFirstLike, 8);

const likedProducts = afterSecondLike.filter((product) => product.liked);

let likedTotal = 0;
for (const product of likedProducts) {
  likedTotal += product.price;
}

console.log(`좋아요 상품 합계: ${formatPrice(likedTotal)}`); // 좋아요 상품 합계: 68,000원
