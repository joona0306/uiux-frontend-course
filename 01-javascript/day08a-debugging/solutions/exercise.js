// JS 디버깅 연습 기본 과제 정답 — 고친 Day 08 앱
// 버그 7개를 고친 곳에 // ✅ 고침 ① … 표시를 해 두었어요. 자세한 기록은 bug-log.md 를 보세요.

import { formatPrice } from './utils.js'; // ✅ 고침 ① './util.js' → './utils.js' (Network 404)

let products = [];             // 전체 상품 목록 (fetch 로 채워요)
let searchText = '';           // 검색어
let selectedCategory = '전체'; // 선택한 카테고리

const searchInput = document.querySelector('.search');
const filterButtons = document.querySelectorAll('.filter-btn'); // ✅ 고침 ⑤ '.filter-button' → '.filter-btn' (length 가 0 이었어요)
const countText = document.querySelector('.result-count');
const productList = document.querySelector('.product-list');
const emptyMessage = document.querySelector('.empty');

function createProductCard(product) {
  const card = document.createElement('li');
  card.classList.add('product-card');

  const image = document.createElement('img');
  image.classList.add('product-image');
  image.src = product.image; // ✅ 고침 ④ product.img → product.image (img 는 없는 속성 → undefined)
  image.alt = product.name;

  const info = document.createElement('div');
  info.classList.add('product-info');

  const category = document.createElement('span');
  category.classList.add('product-category');
  category.textContent = product.category;

  const name = document.createElement('h2');
  name.classList.add('product-name');
  name.textContent = product.name;

  const price = document.createElement('p');
  price.classList.add('product-price');
  price.textContent = formatPrice(product.price);

  info.append(category, name, price);

  const likeButton = document.createElement('button');
  likeButton.classList.add('like-btn');
  likeButton.type = 'button';
  likeButton.setAttribute('aria-label', '좋아요');
  likeButton.textContent = product.liked ? '♥' : '♡';
  likeButton.addEventListener('click', () => {
    toggleLike(product.id); // ✅ 고침 ⑦ product.name → product.id (toggleLike 는 id 와 비교해요)
  });

  card.append(image, info, likeButton);
  return card;
}

function render() {
  const visibleProducts = getVisibleProducts();

  // 1) 목록을 비우고 다시 그리기
  productList.innerHTML = ''; // 빈 글자라 안전해요
  const cards = visibleProducts.map((product) => createProductCard(product));
  productList.append(...cards);

  // 2) 개수와 "없어요" 문구
  countText.textContent = `${visibleProducts.length}개 상품`;
  emptyMessage.hidden = visibleProducts.length > 0;

  // 3) 카테고리 버튼 모양 — 선택한 카테고리와 글자가 같은 버튼만 is-active
  filterButtons.forEach((button) => {
    button.classList.toggle('is-active', button.textContent === selectedCategory);
  });
}

async function loadProducts() {
  try {
    const response = await fetch('./data/products.json');
    if (!response.ok) {
      throw new Error(`상품을 불러오지 못했어요 (상태 코드 ${response.status})`);
    }
    products = await response.json(); // ✅ 고침 ② await 빠짐 (Promise 가 들어가 filter is not a function)
    render();                         // 그리기
  } catch (error) {
    console.error(error);
    countText.textContent = '상품을 불러오지 못했어요. 잠시 후 다시 시도해 주세요.';
  }
}

loadProducts();

function getVisibleProducts() {
  return products.filter((product) => {
    const matchCategory = selectedCategory === '전체' || product.category === selectedCategory; // ✅ 고침 ③ && → ||
    const matchSearch = product.name.includes(searchText);
    return matchCategory && matchSearch; // 두 조건을 모두 만족해야 보여요
  });
}

searchInput.addEventListener('input', (event) => { // ✅ 고침 ⑥ 'change' → 'input' (change 는 Enter·칸 벗어날 때만)
  searchText = event.target.value.trim(); // 상태 바꾸기 (앞뒤 빈칸은 잘라요)
  render();                               // 그리기
});

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    selectedCategory = button.textContent; // 상태 바꾸기 ('전체', '상의' ...)
    render();                              // 그리기 (버튼 모양도 render 가 바꿔요)
  });
});

function toggleLike(id) {
  // 원본 상품을 직접 고치지 않고, 바뀐 상품이 든 "새 배열"을 만들어요 (Day 04의 map + 전개)
  products = products.map((product) =>
    product.id === id ? { ...product, liked: !product.liked } : product
  );
  render();
}
