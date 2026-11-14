// JS 점검 실습 1 정답 예시 — 데이터 다루기

// TODO 1.
const formatPrice = (price) => `${price.toLocaleString('ko-KR')}원`;
console.log(formatPrice(404000)); // 404,000원

// TODO 2. filter 로 거르고 map 으로 이름만 (메서드 이어 쓰기)
function getNamesByCategory(category) {
  return products
    .filter((product) => product.category === category)
    .map((product) => product.name);
}
console.log(getNamesByCategory('가방')); // ['미니 크로스백', '캔버스 토트백']
console.log(getNamesByCategory('모자')); // [] — 맞는 게 없으면 빈 배열 (오류 아님)

// TODO 3. 더해 갈 상자는 반복 밖에
function getTotalPrice(list) {
  let sum = 0;
  for (const product of list) {
    sum += product.price;
  }
  return sum;
}
console.log(getTotalPrice(products)); // 404000

// TODO 4. 지금까지 본 것 중 가장 싼 것을 기억
function getCheapest(list) {
  let cheapest = list[0];
  for (const product of list) {
    if (product.price < cheapest.price) {
      cheapest = product;
    }
  }
  return cheapest;
}
console.log(getCheapest(products).name); // 캔버스 토트백

// TODO 5. 원본은 그대로, 바꿀 것만 복사본으로
function toggleLiked(list, id) {
  return list.map((product) =>
    product.id === id ? { ...product, liked: !product.liked } : product
  );
}
const changed = toggleLiked(products, 3);
console.log(changed[2].liked, products[2].liked); // true false
console.log(changed === products, changed[0] === products[0]); // false true — 새 배열, 안 바뀐 상품은 그대로 재사용
