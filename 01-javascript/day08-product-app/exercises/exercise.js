// Day 08 기본 과제 — 상품 카드 목록 앱을 내 손으로 완성하기
// index.html 을 Live Server 로 여세요. 카드 함수와 불러오기 함수는 미리 만들어 뒀어요.
// 규칙: "이벤트 → 상태 바꾸기 → render()". 화면을 직접 고치는 건 render() 만 해요.
// TODO 아래 빈 줄에 코드를 직접 쳐서 채워 보세요.

import { formatPrice } from './utils.js';

// TODO 1. 상태 변수 세 개를 만드세요. (모두 바뀌는 값이라 let)
//   - products         : 전체 상품 목록, 처음엔 빈 배열 []
//   - searchText       : 검색어, 처음엔 빈 글자 ''
//   - selectedCategory : 선택한 카테고리, 처음엔 '전체'


const searchInput = document.querySelector('.search');
const filterButtons = document.querySelectorAll('.filter-btn');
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

  // TODO 2. ① countText 에 '3개 상품' 처럼 보이는 상품 개수를 쓰세요.
  //         ② 보이는 상품이 0개일 때만 emptyMessage 가 보이게 하세요. (hidden 사용)


  filterButtons.forEach((button) => {
    button.classList.toggle('is-active', button.textContent === selectedCategory);
  });
}

// 조건에 맞는 상품만 골라 돌려주기
function getVisibleProducts() {
  return products.filter((product) => {
    // TODO 3. matchCategory 를 만드세요.
    //   선택한 카테고리가 '전체'이거나, 상품의 category 가 선택한 카테고리와 같으면 true
    const matchCategory = true; // ← 이 줄의 true 를 알맞은 조건으로 바꾸세요

    // TODO 4. matchSearch 를 만드세요.
    //   상품 이름(name)에 검색어(searchText)가 들어 있으면 true (includes 사용)
    const matchSearch = true; // ← 이 줄의 true 를 알맞은 조건으로 바꾸세요

    return matchCategory && matchSearch;
  });
}

// TODO 5. 검색창(searchInput)에 글자를 칠 때마다(input 이벤트)
//   searchText 를 입력값(앞뒤 빈칸은 trim 으로 자르기)으로 바꾸고 render() 를 부르세요.


// TODO 6. 카테고리 버튼(filterButtons)마다 click 이벤트를 달아,
//   selectedCategory 를 누른 버튼의 글자로 바꾸고 render() 를 부르세요.


// TODO 7. toggleLike(id) 함수를 완성하세요.
//   products 를 map 으로 새 배열로 바꾸는데, id 가 같은 상품만 { ...product, liked: !product.liked } 로,
//   나머지는 그대로 두세요. 그다음 render() 를 부르세요.
function toggleLike(id) {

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
