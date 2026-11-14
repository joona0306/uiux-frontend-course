// JS 종합 복습 도전 과제 정답 예시
// 기본 과제 정답에 무료 배송 안내, '+' 버튼, 비우기 확인 창을 더했어요.

import { formatPrice } from './utils.js';

let products = [];
let cartItems = [];

const countText = document.querySelector('.result-count');
const productList = document.querySelector('.product-list');
const cartList = document.querySelector('.cart-list');
const cartEmpty = document.querySelector('.cart-empty');
const cartTotal = document.querySelector('.cart-total');
const cartBadge = document.querySelector('.cart-badge');
const clearButton = document.querySelector('.clear-btn');
const freeShippingNote = document.querySelector('.free-shipping-note');
const confirmDialog = document.querySelector('.confirm-dialog');

const FREE_SHIPPING_LIMIT = 50000; // 무료 배송 기준. 두 곳 이상에서 쓰는 숫자는 이름을 붙여 한 곳에 (Day 03 바꿔보기)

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
    addToCart(product.id);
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
  removeButton.setAttribute('aria-label', `${product.name} 하나 빼기`);
  removeButton.addEventListener('click', () => {
    removeFromCart(item.productId);
  });

  // 2. '+' 버튼 — 담기와 같은 일이니 addToCart 를 그대로 다시 써요
  const plusButton = document.createElement('button');
  plusButton.classList.add('plus-btn');
  plusButton.type = 'button';
  plusButton.textContent = '+';
  plusButton.setAttribute('aria-label', `${product.name} 하나 더`);
  plusButton.addEventListener('click', () => {
    addToCart(item.productId);
  });

  line.append(text, plusButton, removeButton);
  return line;
}

function renderProducts() {
  productList.append(...products.map((product) => createProductCard(product)));
  countText.textContent = `${products.length}개 상품`;
}

function getCartTotal() {
  let sum = 0;
  for (const item of cartItems) {
    const product = products.find((product) => product.id === item.productId);
    sum += product.price * item.quantity;
  }
  return sum;
}

function renderCart() {
  cartList.innerHTML = '';
  cartList.append(...cartItems.map((item) => createCartLine(item)));
  cartEmpty.hidden = cartItems.length > 0;
  cartTotal.hidden = cartItems.length === 0;

  let itemCount = 0;
  for (const item of cartItems) {
    itemCount += item.quantity;
  }
  cartBadge.textContent = `장바구니 ${itemCount}`;

  const subtotal = getCartTotal();
  const shippingFee = subtotal >= FREE_SHIPPING_LIMIT || subtotal === 0 ? 0 : 3000;
  cartTotal.textContent = `상품 ${formatPrice(subtotal)} + 배송비 ${formatPrice(shippingFee)} = ${formatPrice(subtotal + shippingFee)}`;

  // 1. 0원보다 크고 기준보다 작을 때만 남은 금액 안내
  if (subtotal > 0 && subtotal < FREE_SHIPPING_LIMIT) {
    freeShippingNote.textContent = `무료 배송까지 ${formatPrice(FREE_SHIPPING_LIMIT - subtotal)} 남았어요`;
    freeShippingNote.hidden = false;
  } else {
    freeShippingNote.hidden = true;
  }
}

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

function removeFromCart(productId) {
  cartItems = cartItems
    .map((item) => (item.productId === productId ? { ...item, quantity: item.quantity - 1 } : item))
    .filter((item) => item.quantity > 0);
  renderCart();
}

// 3. 비우기 버튼은 확인 창만 열어요
clearButton.addEventListener('click', () => {
  confirmDialog.returnValue = ''; // 지난번에 누른 값('confirm')이 남아 있으면 Esc 로 닫아도 비워져요. 열 때마다 지우기
  confirmDialog.showModal();
});

// form method="dialog" 버튼으로 닫히면 close 이벤트. returnValue 는 누른 버튼의 value
confirmDialog.addEventListener('close', () => {
  if (confirmDialog.returnValue === 'confirm') {
    cartItems = [];
    renderCart();
  }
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
