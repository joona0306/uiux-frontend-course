// Day 08 상품 카드 목록 앱 — 따라 치기 완성본
// 막혔을 때 내 코드와 한 줄씩 비교하는 용도예요. 복사하지 말고 직접 쳐 보세요!
//
// 이 앱의 규칙은 딱 하나예요.
//   "이벤트가 일어나면 → 상태(변수)만 바꾸고 → render() 를 부른다. 화면은 render() 만 그린다."

import { formatPrice } from './utils.js';

// ===== Step 2. 상태 변수 만들기 =====
let products = [];             // 전체 상품 목록 (fetch 로 채워요)
let searchText = '';           // 검색어
let selectedCategory = '전체'; // 선택한 카테고리

const searchInput = document.querySelector('.search');
const filterButtons = document.querySelectorAll('.filter-btn');
const countText = document.querySelector('.result-count');
const productList = document.querySelector('.product-list');
const emptyMessage = document.querySelector('.empty');

// ===== Step 3. 카드 함수 만들기 =====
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
    toggleLike(product.id); // ← Step 9에서 추가: 이 카드의 상품 id 로 좋아요 바꾸기
  });

  card.append(image, info, likeButton);
  return card;
}

// ===== Step 4. render 함수 만들기 =====
function render() {
  const visibleProducts = getVisibleProducts(); // ← Step 6에서 products 를 이걸로 바꿨어요

  // 1) 목록을 비우고 다시 그리기
  productList.innerHTML = ''; // 빈 글자라 안전해요
  const cards = visibleProducts.map((product) => createProductCard(product));
  productList.append(...cards);

  // 2) 개수와 "없어요" 문구
  countText.textContent = `${visibleProducts.length}개 상품`;
  emptyMessage.hidden = visibleProducts.length > 0;

  // 3) 카테고리 버튼 모양 — 선택한 카테고리와 글자가 같은 버튼만 is-active (← Step 8에서 추가)
  filterButtons.forEach((button) => {
    button.classList.toggle('is-active', button.textContent === selectedCategory);
  });
}

// ===== Step 5. 데이터 불러와서 처음 그리기 =====
async function loadProducts() {
  try {
    const response = await fetch('./data/products.json');
    if (!response.ok) {
      throw new Error(`상품을 불러오지 못했어요 (상태 코드 ${response.status})`);
    }
    products = await response.json(); // 상태 바꾸기
    render();                         // 그리기
  } catch (error) {
    console.error(error);
    countText.textContent = '상품을 불러오지 못했어요. 잠시 후 다시 시도해 주세요.';
  }
}

loadProducts();

// ===== Step 6. 조건에 맞는 상품만 고르기 =====
function getVisibleProducts() {
  return products.filter((product) => {
    const matchCategory = selectedCategory === '전체' || product.category === selectedCategory;
    const matchSearch = product.name.includes(searchText);
    return matchCategory && matchSearch; // 두 조건을 모두 만족해야 보여요
  });
}

// ===== Step 7. 검색창 연결하기 =====
searchInput.addEventListener('input', (event) => {
  searchText = event.target.value.trim(); // 상태 바꾸기 (앞뒤 빈칸은 잘라요)
  render();                               // 그리기
});

// ===== Step 8. 카테고리 버튼 연결하기 =====
filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    selectedCategory = button.textContent; // 상태 바꾸기 ('전체', '상의' ...)
    render();                              // 그리기 (버튼 모양도 render 가 바꿔요)
  });
});

// ===== Step 9. 좋아요 토글하기 =====
function toggleLike(id) {
  // 원본 상품을 직접 고치지 않고, 바뀐 상품이 든 "새 배열"을 만들어요 (Day 04의 map + 전개)
  products = products.map((product) =>
    product.id === id ? { ...product, liked: !product.liked } : product
  );
  render();
}
