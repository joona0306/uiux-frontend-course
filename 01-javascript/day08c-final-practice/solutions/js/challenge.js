// JS 마무리 실습 — 도전 과제 정답: 추천 메뉴를 JSON에서 불러와 그리기
// Day 07(fetch·try...catch)과 Day 08(카드 함수·map·append)을 그대로 이어 써요.
// 모듈(type="module")이라 exercise.js 와 변수 이름이 겹쳐도 서로 부딪치지 않아요.

import { formatPrice } from './utils.js';

const productList = document.querySelector('.product-list');

// 카드 하나 만들기 — HTML에 직접 썼던 카드와 같은 구조·클래스
function createMenuCard(item) {
  const card = document.createElement('li');
  card.classList.add('product-card');

  const image = document.createElement('img');
  image.classList.add('product-image');
  image.src = item.image;
  image.alt = item.name;
  image.width = 400;
  image.height = 300;

  const info = document.createElement('div');
  info.classList.add('product-info');

  const category = document.createElement('span');
  category.classList.add('product-category');
  category.textContent = item.category;

  // 페이지 제목 순서(h1 → h2 → h3)를 지키려고 h3 를 써요
  const name = document.createElement('h3');
  name.classList.add('product-name');
  name.textContent = item.name;

  const price = document.createElement('p');
  price.classList.add('product-price');
  price.textContent = formatPrice(item.price);

  info.append(category, name, price);
  card.append(image, info);
  return card;
}

async function loadMenu() {
  try {
    const response = await fetch('./data/menu.json');
    if (!response.ok) {
      throw new Error(`메뉴를 불러오지 못했어요 (상태 코드 ${response.status})`);
    }
    const menu = await response.json();
    productList.innerHTML = ''; // HTML에 써 둔 카드 4개를 비우고 (빈 글자라 안전해요)
    productList.append(...menu.map((item) => createMenuCard(item)));
  } catch (error) {
    // 실패하면 HTML에 써 둔 카드 4개가 그대로 남아요 — 화면이 비지 않아요
    console.error(error);
  }
}

loadMenu();
