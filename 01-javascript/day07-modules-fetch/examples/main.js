// Day 07 따라 치기 완성본 — main.js
// 막혔을 때 내 코드와 한 줄씩 비교하는 용도예요. 복사하지 말고 직접 쳐 보세요!

// ===== Step 3. import로 가져오기 =====
import { shopName, formatPrice } from './utils.js';
import createProductCard from './card.js'; // ← Step 4에서 추가 (default 는 중괄호 없이)

console.log(shopName);           // MY SHOP
console.log(formatPrice(39000)); // 39,000원
document.querySelector('h1').textContent = shopName;

// ===== Step 5. JSON 살펴보기 =====
const jsonText = '{ "name": "린넨 셔츠", "price": 39000 }'; // JSON 은 "글자"예요
const parsedItem = JSON.parse(jsonText);                      // 글자 → JS 객체
console.log(parsedItem.name, parsedItem.price);              // 린넨 셔츠 39000
console.log(JSON.stringify(parsedItem));                     // 객체 → 글자: {"name":"린넨 셔츠","price":39000}

// ===== Step 6. fetch가 돌려주는 Promise 보기 =====
const promise = fetch('./products.json');
console.log(promise); // Promise {<pending>} — "나중에 결과를 줄게"라는 진동벨

// ===== Step 7. async/await로 데이터 받기 =====
const productList = document.querySelector('.product-list');
const countText = document.querySelector('.result-count');

async function loadProducts() {
  try { // ← Step 9에서 Step 7 함수 안을 try 로 감쌌어요
    const response = await fetch('./products.json'); // 응답이 올 때까지 기다리기
    if (!response.ok) { // ← Step 9에서 추가
      throw new Error(`파일을 불러오지 못했어요 (상태 코드 ${response.status})`);
    }
    const products = await response.json(); // 응답 본문(JSON 글자) → JS 배열
    console.log(products);

    // ===== Step 8. 받은 데이터로 카드 그리기 =====
    const cards = products.map((product) => createProductCard(product));
    productList.append(...cards);
    countText.textContent = `${products.length}개 상품`;

    // ===== Step 9. try...catch로 실패 대비하기 =====
    // (Step 7 함수를 try { } 로 감싸고, 위의 if (!response.ok) 와 아래 catch 를 더했어요)
  } catch (error) {
    console.error(error); // 개발자용: 콘솔에 빨간 글씨로
    countText.textContent = '상품을 불러오지 못했어요. 잠시 후 다시 시도해 주세요.'; // 사용자용: 화면에
  }
}

loadProducts();
