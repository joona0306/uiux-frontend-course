// JS 종합 복습 기본 과제 정답 예시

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

// TODO 1. 더해 갈 상자는 반복 밖에 0 으로 (Day 02 Step 9), 상품 찾기는 find (JS 복습 ① Step 9)
function getCartTotal() {
  let sum = 0;
  for (const item of cartItems) {
    const product = products.find((product) => product.id === item.productId);
    sum += product.price * item.quantity;
  }
  return sum;
}

// TODO 2. 장바구니처럼 "바뀌는 부분"만 다시 그려요. 상품 목록은 처음에 한 번 그렸어요(renderProducts)
function renderCart() {
  cartList.innerHTML = '';
  cartList.append(...cartItems.map((item) => createCartLine(item)));
  cartEmpty.hidden = cartItems.length > 0;
  cartTotal.hidden = cartItems.length === 0; // 비었으면 합계 줄은 숨기기

  let itemCount = 0;
  for (const item of cartItems) {
    itemCount += item.quantity;
  }
  cartBadge.textContent = `장바구니 ${itemCount}`;

  const subtotal = getCartTotal();
  const shippingFee = subtotal >= 50000 || subtotal === 0 ? 0 : 3000; // 5만 원 이상이거나 비었으면 0원
  cartTotal.textContent = `상품 ${formatPrice(subtotal)} + 배송비 ${formatPrice(shippingFee)} = ${formatPrice(subtotal + shippingFee)}`;
}

// TODO 3. 원래 배열을 고치지 않고 새 배열로 (JS 복습 ① 도전 과제와 같은 모양)
function addToCart(productId) {
  const existing = cartItems.find((item) => item.productId === productId);

  if (existing !== undefined) {
    cartItems = cartItems.map((item) =>
      item.productId === productId ? { ...item, quantity: item.quantity + 1 } : item
    );
  } else {
    cartItems = [...cartItems, { productId: productId, quantity: 1 }];
  }
  renderCart();
}

// TODO 4. map 으로 하나 줄이고, filter 로 0개 줄 없애기 — 메서드 이어 쓰기
function removeFromCart(productId) {
  cartItems = cartItems
    .map((item) => (item.productId === productId ? { ...item, quantity: item.quantity - 1 } : item))
    .filter((item) => item.quantity > 0); // 0개가 된 줄은 걸러서 없애요
  renderCart();
}

// TODO 5. 빈 배열로 "바꾸기"도 상태 바꾸기예요. 그다음 다시 그리기
clearButton.addEventListener('click', () => {
  cartItems = [];
  renderCart();
});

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
