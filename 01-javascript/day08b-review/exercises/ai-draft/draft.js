// AI 가 만들어 준 코드 (초안) — 그대로 쓰면 안 돼요!
// 질문: "상품 목록을 그리고, 합계를 보여 주고, '싼 순서로' · '원래 순서로' 버튼을 만들어 줘"

const items = [
  { name: '린넨 셔츠', price: 39000 },
  { name: '와이드 데님', price: 59000 },
  { name: '레더 로퍼', price: 89000 },
  { name: '캔버스 토트백', price: 29000 },
];

const itemList = document.querySelector('.items-list');
const summary = document.querySelector('.summary');
const sortButton = document.querySelector('.sort-btn');
const resetButton = document.querySelector('.reset-btn');

function getTotal(products) {
  let total = 0;
  for (let i = 0; i <= products.length; i++) {
    total += products[i].price;
  }
}

function sortByPrice(products) {
  return products.sort((a, b) => a.price - b.price);
}

function render(products) {
  itemList.innerHTML = '';
  products.forEach((product) => {
    const li = document.createElement('li');
    li.textContent = `${product.name} · ${product.price.toLocaleString('ko-KR')}원`;
    itemList.append(li);
  });
  summary.textContent = `합계 ${getTotal(products).toLocaleString('ko-KR')}원`;
}

sortButton.addEventListener('click', () => {
  render(sortByPrice(items));
});

resetButton.addEventListener('click', () => {
  render(items);
});

render(items);
