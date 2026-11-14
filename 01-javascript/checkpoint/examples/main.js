// JS 점검 몸풀기 완성본 — 데이터 → 화면 → 이벤트를 10분 만에 한 바퀴
// products 는 data.js 에 있어요.

// ===== Step 2. 배열을 목록으로 그리기 =====
const countText = document.querySelector('.count');
const nameList = document.querySelector('.name-list');

function showProducts(category) {
  const visible = products.filter((product) => category === '전체' || product.category === category);
  nameList.innerHTML = '';
  visible.forEach((product) => {
    const item = document.createElement('li');
    item.textContent = `${product.name} (${product.price.toLocaleString('ko-KR')}원)`;
    nameList.append(item);
  });
  countText.textContent = `${visible.length}개`;
}

showProducts('전체');

// ===== Step 3. 고를 때마다 다시 그리기 =====
const categorySelect = document.querySelector('#category-select');

categorySelect.addEventListener('change', (event) => {
  showProducts(event.target.value); // <select> 는 고른 값이 바뀔 때 change (Day 06 용어 사전)
});
