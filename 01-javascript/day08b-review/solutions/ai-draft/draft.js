// AI 초안을 고친 정답 — 고친 줄마다 "// 고침 n" 표시를 달았어요.
// 질문: "상품 목록을 그리고, 합계를 보여 주고, '싼 순서로' · '원래 순서로' 버튼을 만들어 줘"

const items = [
  { name: '린넨 셔츠', price: 39000 },
  { name: '와이드 데님', price: 59000 },
  { name: '레더 로퍼', price: 89000 },
  { name: '캔버스 토트백', price: 29000 },
];

const itemList = document.querySelector('.item-list'); // 고침 1: HTML 의 class 는 item-list (items-list 아님)
const summary = document.querySelector('.summary');
const sortButton = document.querySelector('.sort-btn');
const resetButton = document.querySelector('.reset-btn');

function getTotal(products) {
  let total = 0;
  for (let i = 0; i < products.length; i++) { // 고침 2: 칸 번호는 0 ~ length - 1 이라 < 로
    total += products[i].price;
  }
  return total; // 고침 3: 합계를 돌려줘야 함수 밖에서 쓸 수 있어요
}

function sortByPrice(products) {
  return [...products].sort((a, b) => a.price - b.price); // 고침 4: 복사본을 정렬 — 원래 items 순서는 그대로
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
