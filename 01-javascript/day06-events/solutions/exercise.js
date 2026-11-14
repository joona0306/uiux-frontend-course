// Day 06 기본 과제 정답 예시

// TODO 1. 다크 모드 — 모양은 CSS(body.dark)에 미리 있고, JS 는 클래스만 붙였다 뗐다 해요
const themeButton = document.querySelector('.theme-btn');

themeButton.addEventListener('click', () => {
  const isDark = document.body.classList.toggle('dark'); // 붙였으면 true
  themeButton.textContent = isDark ? '☀️ 라이트 모드' : '🌙 다크 모드';
});

// TODO 2. 수량 — 숫자(상태)를 바꾼 다음, 화면 글자를 그 숫자로 다시 써요
const plusButton = document.querySelector('.plus-btn');
const minusButton = document.querySelector('.minus-btn');
const quantityText = document.querySelector('.qty-number');
let quantity = 1;

plusButton.addEventListener('click', () => {
  quantity = quantity + 1;
  quantityText.textContent = quantity;
});

minusButton.addEventListener('click', () => {
  if (quantity > 1) { // 1 아래로는 내려가지 않게
    quantity = quantity - 1;
  }
  quantityText.textContent = quantity;
});

// TODO 3. 탭 — "전부 끄고, 누른 것만 켜기"
const tabButtons = document.querySelectorAll('.tab-btn');
const tabPanels = document.querySelectorAll('.tab-panel');

tabButtons.forEach((button, index) => {
  button.addEventListener('click', () => {
    tabButtons.forEach((otherButton) => otherButton.classList.remove('is-active'));
    tabPanels.forEach((panel) => {
      panel.hidden = true;
    });
    button.classList.add('is-active');
    tabPanels[index].hidden = false; // 버튼과 같은 번호의 내용
  });
});

// TODO 4. 글자 수 — input 이벤트는 한 글자 칠 때마다 불려요
const reviewInput = document.querySelector('.review-input');
const charCount = document.querySelector('.char-count');

reviewInput.addEventListener('input', (event) => {
  charCount.textContent = `${event.target.value.length}/50`;
});

// TODO 5. 리뷰 등록 — 폼 제출의 기본 동작(페이지 새로 열기)을 막고 우리가 직접 처리해요
const reviewForm = document.querySelector('.review-form');
const reviewMessage = document.querySelector('.review-message');
const reviewList = document.querySelector('.review-list');

reviewForm.addEventListener('submit', (event) => {
  event.preventDefault();

  if (reviewInput.value === '') {
    reviewMessage.textContent = '리뷰를 입력해 주세요.';
  } else {
    const item = document.createElement('li');
    item.textContent = reviewInput.value; // 사용자가 쓴 글자 → textContent (innerHTML 은 XSS 위험)
    reviewList.append(item);

    reviewInput.value = '';
    charCount.textContent = '0/50'; // 코드로 value 를 바꾸면 input 이벤트가 안 불려서 직접 되돌려요
    reviewMessage.textContent = '';
  }
});
