// Day 05 기본 과제 정답 예시
// 가게 이름 같은 값은 여러분 것으로 달라도 정답이에요.

// TODO 1. 요소를 찾을 때는 CSS 선택자와 똑같이 써요. 태그 이름만 쓰면 그 태그 중 첫 번째.
const shopTitle = document.querySelector('h1');
shopTitle.textContent = 'MINJI SHOP';

// TODO 2. 개수를 직접 8로 쓰면 데이터가 바뀔 때 틀려져요. 배열의 length 로 계산해요.
const countText = document.querySelector('.result-count');
countText.textContent = `총 ${products.length}개 상품`; // 총 8개 상품

// TODO 3. querySelectorAll 은 여러 개를 목록으로 돌려줘요. [번호]로 하나씩 꺼낼 수 있어요.
const filterButtons = document.querySelectorAll('.filter-btn');
filterButtons[0].classList.remove('is-active'); // 전체
filterButtons[4].classList.add('is-active');    // 가방

const formatPrice = (price) => `${price.toLocaleString('ko-KR')}원`;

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

  // TODO 4. 클래스 이름을 공통 CSS 와 똑같이 써야 스타일이 입혀져요.
  const price = document.createElement('p');
  price.classList.add('product-price');
  price.textContent = formatPrice(product.price);

  // TODO 5. 이미 들어 있는 글자 뒤에 이어 붙이기 (문자열 + 문자열)
  if (product.price >= 50000) {
    price.textContent = price.textContent + ' · 무료배송';
  }

  info.append(category, name, price);
  card.append(image, info);
  return card;
}

// TODO 6. map 은 "상품 배열 → 카드 배열"로 바꿔 줘요. 전개(...)로 펼쳐 append 에 한꺼번에 넘겨요.
const productList = document.querySelector('.product-list');
const cards = products.map((product) => createProductCard(product));
productList.append(...cards);
