// Day 05 도전 과제 정답 예시
// exercise.js 와 한 페이지에서 실행되므로, 거기서 쓴 이름(filterButtons 등)과 겹치지 않는 새 이름을 써요.

// 1. 필터 버튼에 개수 달기
const categoryButtons = document.querySelectorAll('.filter-btn');

categoryButtons.forEach((button) => {
  const label = button.textContent; // '전체', '상의' ...

  if (label === '전체') {
    button.textContent = `${label} (${products.length})`;
  } else {
    // 버튼 글자와 같은 분류의 상품만 골라 개수를 세요
    const sameCategory = products.filter((product) => product.category === label);
    button.textContent = `${label} (${sameCategory.length})`;
  }
});

// 2. 가장 싼 상품 찾기 — 첫 상품을 "지금까지 가장 싼 것"으로 두고, 더 싼 게 나오면 바꿔요
let cheapest = products[0];

for (const product of products) {
  if (product.price < cheapest.price) {
    cheapest = product;
  }
}

console.log('최저가 상품:', cheapest.name); // 최저가 상품: 캔버스 토트백

// 화면의 카드는 products 와 같은 순서로 그려졌으니, 같은 번호의 카드를 꾸미면 돼요
const allCards = document.querySelectorAll('.product-card');

products.forEach((product, index) => {
  if (product.id === cheapest.id) { // id 로 같은 상품인지 확인
    allCards[index].style.outline = '3px solid #ff9500'; // index 는 7 (0부터 세요)
  }
});
