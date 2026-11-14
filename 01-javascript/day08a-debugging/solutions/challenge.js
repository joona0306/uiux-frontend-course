// JS 디버깅 연습 도전 과제 정답 — 오류 없는 버그 3개를 고친 Day 08 도전 앱
// 고친 곳에 // ✅ 표시를 해 두었어요.

import { formatPrice } from './utils.js';

let products = [];
let searchText = '';
let selectedCategory = '전체';
let sortOrder = 'default';   // 도전 1: 'default' | 'low' | 'high'
let showLikedOnly = false;   // 도전 2: 좋아요만 보기 켜짐/꺼짐

const searchInput = document.querySelector('.search');
const filterButtons = document.querySelectorAll('nav .filter-btn'); // 도전 2: 카테고리 버튼만 (좋아요만 버튼 제외)
const sortSelect = document.querySelector('.sort-select');
const likedOnlyButton = document.querySelector('.liked-only-btn');
const likeTotal = document.querySelector('.like-total');
const countText = document.querySelector('.result-count');
const productList = document.querySelector('.product-list');
const emptyMessage = document.querySelector('.empty');

// 카드 하나 만들기 (Day 05·07 과 같고, 하트 버튼에 click 만 더했어요)
function createProductCard(product) {
  const card = document.createElement('li');
  card.classList.add('product-card');

  const image = document.createElement('img');
  image.classList.add('product-image');
  image.src = product.image;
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
    toggleLike(product.id);
  });

  card.append(image, info, likeButton);
  return card;
}

// 화면 그리기 — 상태를 보고 화면 전체를 다시 그려요
function render() {
  const visibleProducts = getVisibleProducts();

  productList.innerHTML = '';
  const cards = visibleProducts.map((product) => createProductCard(product));
  productList.append(...cards);

  countText.textContent = `${visibleProducts.length}개 상품`;
  emptyMessage.hidden = visibleProducts.length > 0;

  filterButtons.forEach((button) => {
    button.classList.toggle('is-active', button.textContent.trim() === selectedCategory); // ✅ 고침 ① 비교할 때도 trim()
  });

  // 도전 2: 좋아요만 보기 버튼 모양도 상태를 보고
  likedOnlyButton.classList.toggle('is-active', showLikedOnly);

  // 도전 3: 좋아요 개수는 "전체 상품" 기준
  const likedCount = products.filter((product) => product.liked).length;
  likeTotal.textContent = `♥ ${likedCount}`;
}

// 조건에 맞는 상품만 골라 돌려주기
function getVisibleProducts() {
  const filtered = products.filter((product) => {
      const matchCategory = selectedCategory === '전체' || product.category === selectedCategory;

      const matchSearch = product.name.includes(searchText);

    // 도전 2: 꺼져 있으면 통과, 켜져 있으면 liked 인 것만
    const matchLiked = !showLikedOnly || product.liked;

    return matchCategory && matchSearch && matchLiked;
  });

  // 도전 1: sort 는 원래 배열을 바꾸므로 [...] 로 복사한 뒤 정렬
  //   비교 함수가 음수를 돌려주면 a 가 앞, 양수면 b 가 앞 → a.price - b.price 는 싼 것부터
  if (sortOrder === 'low') {
    return [...filtered].sort((a, b) => a.price - b.price); // ✅ 고침 ② products.sort → [...filtered].sort (거른 결과를, 복사해서)
  }
  if (sortOrder === 'high') {
    return [...filtered].sort((a, b) => b.price - a.price);
  }
  return filtered;
}

// 도전 1: select 는 고른 값이 바뀔 때 change 이벤트가 나요
sortSelect.addEventListener('change', (event) => {
  sortOrder = event.target.value;
  render();
});

// 도전 2: 누를 때마다 true ↔ false
likedOnlyButton.addEventListener('click', () => {
  showLikedOnly = !showLikedOnly; // ✅ 고침 ③ = true → = !showLikedOnly (켜기만 되고 끄기가 안 됐어요)
  render();
});

searchInput.addEventListener('input', (event) => {
  searchText = event.target.value.trim();
  render();
});

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    selectedCategory = button.textContent.trim(); // ✅ 고침 ① HTML 줄바꿈·빈칸까지 글자에 들어 있었어요 → trim()
    render();
  });
});

function toggleLike(id) {
  products = products.map((product) =>
    product.id === id ? { ...product, liked: !product.liked } : product
  );
  render();
}

// 데이터 불러오기 — 받으면 상태(products)를 바꾸고 render()
async function loadProducts() {
  try {
    const response = await fetch('./data/products.json');
    if (!response.ok) {
      throw new Error(`상품을 불러오지 못했어요 (상태 코드 ${response.status})`);
    }
    products = await response.json();
    render();
  } catch (error) {
    console.error(error);
    countText.textContent = '상품을 불러오지 못했어요. 잠시 후 다시 시도해 주세요.';
  }
}

loadProducts();
