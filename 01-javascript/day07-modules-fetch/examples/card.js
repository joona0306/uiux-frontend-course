// Day 07 따라 치기 완성본 — card.js (상품 카드 하나를 만드는 함수)

// ===== Step 4. export default로 카드 함수 내보내기 =====
import { formatPrice } from './utils.js'; // 모듈끼리도 서로 가져다 쓸 수 있어요

// 파일의 "대표" 하나는 default 로 내보내요
export default function createProductCard(product) {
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

  card.append(image, info, likeButton);
  return card;
}
