// Day 05 기본 과제 — 나만의 상품 목록 화면
// products 는 data.js 에 이미 있어요. (index.html 에서 data.js 가 먼저 연결되어 있어요)
// TODO 아래 빈 줄에 코드를 직접 쳐서 채워 보세요. 하나 채울 때마다 저장하고 화면과 콘솔을 확인하세요.

// TODO 1. h1 요소를 찾아 shopTitle 변수에 넣고, 글자를 여러분의 가게 이름으로 바꾸세요.
//   예) 'MINJI SHOP'


// TODO 2. .result-count 요소를 찾아 countText 변수에 넣고, '총 8개 상품' 이 보이게 하세요.
//   힌트: 8을 직접 쓰지 말고 products.length 와 템플릿 리터럴을 쓰세요.


// TODO 3. '전체' 버튼에서 is-active 클래스를 떼고, '가방' 버튼에 붙이세요.
//   힌트: document.querySelectorAll('.filter-btn') 을 filterButtons 변수에 넣으세요. [0] 이 '전체', [4] 가 '가방'이에요.


// 가격 모양 함수 (Day 03에서 만든 것)
const formatPrice = (price) => `${price.toLocaleString('ko-KR')}원`;

// 카드 하나를 만드는 함수 (이미지·분류·이름은 미리 만들어 뒀어요)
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

  // TODO 4. 가격 요소를 만드세요. (화면 결과는 TODO 6까지 채워야 보여요)
  //   - <p> 를 만들어 price 변수에 넣고, product-price 클래스를 붙이세요.
  //   - 글자는 '39,000원' 처럼 보이게 하세요. (위의 formatPrice 사용)


  // TODO 5. 가격이 50000 이상이면 가격 글자 뒤에 ' · 무료배송' 을 붙이세요. (이것도 TODO 6 뒤에 보여요)
  //   예상 결과: 59,000원 · 무료배송 / 39,000원 (5만 원 미만은 그대로)
  //   힌트: if 문 안에서 price.textContent = price.textContent + ' · 무료배송';


  info.append(category, name, price);
  card.append(image, info);
  return card;
}

// TODO 6. .product-list 요소를 찾아 productList 변수에 넣고,
//   products 를 map 으로 카드 배열(cards)로 바꾼 뒤, productList.append(...cards) 로 한 번에 넣으세요.
//   예상 결과: 화면에 카드 8장
