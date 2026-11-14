// Day 05 따라 치기 완성본
// 막혔을 때 내 코드와 한 줄씩 비교하는 용도예요. 복사하지 말고 직접 쳐 보세요!
// products 는 data.js 에서 만든 배열이에요. (data.js 가 main.js 보다 먼저 연결되어 있어요)

// ===== Step 2. querySelector로 요소 찾기 =====
const title = document.querySelector('h1');
console.log(title);

// ===== Step 3. textContent로 글자 바꾸기 =====
console.log(title.textContent); // MY SHOP
title.textContent = 'MINJI SHOP';

const countText = document.querySelector('.result-count');
countText.textContent = `${products.length}개 상품`; // 8개 상품

// ===== Step 4. querySelectorAll로 여러 개 찾기 =====
const filterButtons = document.querySelectorAll('.filter-btn');
console.log(filterButtons.length); // 5

filterButtons.forEach((button) => {
  console.log(button.textContent); // 전체, 상의, 하의, 신발, 가방
});

// ===== Step 5. classList로 클래스 붙이고 떼기 =====
filterButtons[0].classList.remove('is-active'); // '전체' 버튼에서 떼기
filterButtons[1].classList.add('is-active');    // '상의' 버튼에 붙이기

console.log(filterButtons[1].classList.contains('is-active')); // true
console.log(filterButtons[0].classList.contains('is-active')); // false

// ===== Step 6. style과 hidden으로 직접 꾸미기 =====
const header = document.querySelector('.header');
header.style.backgroundColor = '#fff4e5'; // CSS의 background-color
header.style.borderBottomColor = '#ff9500';

const emptyMessage = document.querySelector('.empty');
emptyMessage.hidden = true; // 상품이 있으니 "없어요" 문구는 숨기기

// ===== Step 7. innerHTML — 태그까지 넣기 =====
countText.innerHTML = `<strong>${products.length}</strong>개 상품`; // 8 이 굵게

// ===== Step 8. createElement와 append =====
const notice = document.createElement('p');
notice.textContent = '5만 원 이상 무료 배송';
notice.style.padding = '0 24px'; // 양옆 여백을 다른 줄과 맞추기
header.after(notice); // 헤더 바로 다음 자리에 넣기

// ===== Step 9. 카드 함수 — 이미지 =====
const formatPrice = (price) => `${price.toLocaleString('ko-KR')}원`; // Day 03에서 만든 함수

function createProductCard(product) {
  const card = document.createElement('li');
  card.classList.add('product-card');

  const image = document.createElement('img');
  image.classList.add('product-image');
  image.src = product.image;
  image.alt = product.name; // 이미지가 안 떠도 이름이 남도록

  // ===== Step 10. 카드 함수 — 상품 정보 =====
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
  price.textContent = formatPrice(product.price); // 39000 → 39,000원

  info.append(category, name, price);

  // ===== Step 11. 카드 함수 — 좋아요 버튼과 반환 =====
  const likeButton = document.createElement('button');
  likeButton.classList.add('like-btn');
  likeButton.type = 'button';
  likeButton.setAttribute('aria-label', '좋아요');
  likeButton.textContent = product.liked ? '♥' : '♡';

  card.append(image, info, likeButton);
  return card; // 완성된 카드를 함수 밖으로 돌려주기
}

// ===== Step 12. 배열로 카드 목록 그리기 =====
const productList = document.querySelector('.product-list');

// 상품 배열 → 카드 요소 배열 (Day 04의 map)
const cards = products.map((product) => createProductCard(product));
productList.append(...cards); // 전개 연산자로 카드 8장을 한 번에 넣기
