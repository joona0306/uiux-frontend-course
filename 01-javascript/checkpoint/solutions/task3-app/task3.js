// JS 점검 실습 3 정답 예시 — 상품 찾기 앱

import { formatPrice } from './utils.js';

let products = [];
let selectedCategory = '전체';
let searchText = '';

const searchForm = document.querySelector('.search-form');
const categorySelect = document.querySelector('#category-select');
const keywordInput = document.querySelector('#keyword');
const keywordError = document.querySelector('#keyword-error');
const countText = document.querySelector('.result-count');
const resultList = document.querySelector('.result-list');
const emptyMessage = document.querySelector('.empty');

// TODO 1. await 두 번 + response.ok 확인 + try...catch (Day 07)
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
    countText.textContent = '상품을 불러오지 못했어요.';
  }
}

loadProducts();

// TODO 2. 두 조건을 모두 (&&). '전체'면 카테고리는 무조건 통과 (||)
function getVisibleProducts() {
  return products.filter((product) => {
    const matchCategory = selectedCategory === '전체' || product.category === selectedCategory;
    const matchName = product.name.includes(searchText);
    return matchCategory && matchName;
  });
}

// TODO 3. 상태를 보고 처음부터 다시 그리기. 상품 이름은 textContent 로 (innerHTML 아님)
function render() {
  const visibleProducts = getVisibleProducts();

  resultList.innerHTML = '';
  visibleProducts.forEach((product) => {
    const item = document.createElement('li');
    item.textContent = `${product.name} · ${product.category} · ${formatPrice(product.price)}`;
    resultList.append(item);
  });

  countText.textContent = `${visibleProducts.length}개 상품`;
  emptyMessage.hidden = visibleProducts.length > 0;
}

// TODO 4. 이벤트 → 상태 → render
categorySelect.addEventListener('change', (event) => {
  selectedCategory = event.target.value;
  render();
});

// TODO 5. 검사는 HTML(required, minlength)이, 문구는 JS 가
searchForm.addEventListener('submit', (event) => {
  event.preventDefault();

  let message = '';
  if (keywordInput.validity.valueMissing) {
    message = '검색어를 입력해 주세요.';
  } else if (keywordInput.validity.tooShort) {
    message = '2글자 이상 입력해 주세요.';
  }

  if (message !== '') {
    keywordError.textContent = message;
    keywordInput.setAttribute('aria-invalid', 'true');
    keywordInput.focus();
    return;
  }

  keywordError.textContent = '';
  keywordInput.removeAttribute('aria-invalid');
  searchText = keywordInput.value.trim();
  render();
});
