// JS 종합 복습 기본 과제 — 장바구니 완성하기
// 카드 만들기·장바구니 줄 만들기·상품 목록 그리기·불러오기는 미리 들어 있어요. TODO 5개를 채워 장바구니를 완성하세요.
// 규칙: "이벤트 → 상태(cartItems) 바꾸기 → renderCart()"
// 처음 열면 콘솔에 'ReferenceError: renderCart is not defined' 가 보여요. TODO 2 를 채우면 사라져요.

import { formatPrice } from './utils.js';

let products = [];  // 상품 목록 (fetch 로 채워요)
let cartItems = []; // 장바구니: [{ productId: 1, quantity: 2 }, ...] (JS 복습 ① 과 같은 모양)

const countText = document.querySelector('.result-count');
const productList = document.querySelector('.product-list');
const cartList = document.querySelector('.cart-list');
const cartEmpty = document.querySelector('.cart-empty');
const cartTotal = document.querySelector('.cart-total');
const cartBadge = document.querySelector('.cart-badge');
const clearButton = document.querySelector('.clear-btn');

// Day 05·08 카드와 같은 클래스 이름. 오늘은 하트 대신 "담기" 버튼을 넣어요
function createProductCard(product) {
  const card = document.createElement('li');
  card.classList.add('product-card');

  const image = document.createElement('img');
  image.classList.add('product-image');
  image.src = product.image;
  image.alt = product.name;

  const info = document.createElement('div');
  info.classList.add('product-info');

  const name = document.createElement('h2');
  name.classList.add('product-name');
  name.textContent = product.name;

  const price = document.createElement('p');
  price.classList.add('product-price');
  price.textContent = formatPrice(product.price);

  const addButton = document.createElement('button');
  addButton.classList.add('add-btn');
  addButton.type = 'button';
  addButton.textContent = '담기';
  addButton.addEventListener('click', () => {
    addToCart(product.id); // 상태 바꾸기는 함수에 맡겨요
  });

  info.append(name, price, addButton);
  card.append(image, info);
  return card;
}

function createCartLine(item) {
  const product = products.find((product) => product.id === item.productId);

  const line = document.createElement('li');
  line.classList.add('cart-line');

  const text = document.createElement('span');
  text.textContent = `${product.name} x ${item.quantity} · ${formatPrice(product.price * item.quantity)}`;

  const removeButton = document.createElement('button');
  removeButton.classList.add('remove-btn');
  removeButton.type = 'button';
  removeButton.textContent = '빼기';
  removeButton.setAttribute('aria-label', `${product.name} 하나 빼기`); // '빼기'만으로는 무엇을 빼는지 안 들려요
  removeButton.addEventListener('click', () => {
    removeFromCart(item.productId);
  });

  line.append(text, removeButton);
  return line;
}

// 상품 목록은 바뀌지 않으니 처음에 한 번만 그려요.
// (매번 다시 그리면 방금 누른 '담기' 버튼이 새 버튼으로 바뀌어 키보드 포커스가 사라져요)
function renderProducts() {
  productList.append(...products.map((product) => createProductCard(product)));
  countText.textContent = `${products.length}개 상품`;
}

// TODO 1. 장바구니 합계(숫자)를 돌려주는 getCartTotal 함수를 만드세요.
//   - cartItems 를 for...of 로 돌며, 그 줄의 상품을 products 에서 find 로 찾아 가격 × 수량을 더해요.
//   확인: 린넨 셔츠 2개 + 미니 크로스백 1개면 113000


// TODO 2. 장바구니를 그리는 renderCart 함수를 만드세요.
//   - .cart-list 를 비우고, cartItems 를 map 으로 createCartLine 에 넣어 만든 줄들을 append
//   - 비었으면 .cart-empty 보이기, 아니면 숨기기 (hidden) / 합계 줄(.cart-total)은 비었으면 숨기기
//   - .cart-badge 는 '장바구니 3' 처럼 "수량을 모두 더한" 개수
//   - .cart-total 은 '상품 113,000원 + 배송비 0원 = 113,000원' (5만 원 이상이면 배송비 0원, 아니면 3,000원)


// TODO 3. 상품 id 를 받아 장바구니에 하나 담는 addToCart 함수를 만드세요. 원래 배열은 고치지 말고 "새 배열"로!
//   - 이미 담긴 상품이면 그 줄의 quantity + 1 (map + 전개), 처음이면 { productId: productId, quantity: 1 } 을 끝에 추가
//   - 상태를 바꾼 뒤 renderCart()


// TODO 4. 상품 id 를 받아 하나 빼는 removeFromCart 함수를 만드세요.
//   - 그 줄의 quantity - 1 한 새 배열을 만들고(map), quantity 가 0 이 된 줄은 걸러 내요(filter)
//   - 상태를 바꾼 뒤 renderCart()


// TODO 5. '장바구니 비우기'(.clear-btn, 위에서 clearButton 으로 찾아 두었어요)를 누르면 장바구니를 비우세요.
//   - cartItems 를 빈 배열로 바꾸고 renderCart()

async function loadProducts() {
  try {
    const response = await fetch('./data/products.json');
    if (!response.ok) {
      throw new Error(`상품을 불러오지 못했어요 (상태 코드 ${response.status})`);
    }
    products = await response.json();
    renderProducts();
    renderCart();
  } catch (error) {
    console.error(error);
    countText.textContent = '상품을 불러오지 못했어요. 잠시 후 다시 시도해 주세요.';
  }
}

loadProducts();
