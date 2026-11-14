// Day 06 따라 치기 완성본
// 막혔을 때 내 코드와 한 줄씩 비교하는 용도예요. 복사하지 말고 직접 쳐 보세요!

// ===== Step 2. 클릭하면 숫자 올리기 =====
const likeButton = document.querySelector('.like-btn');
let likeCount = 0; // 바뀌는 값이라 let

// ===== Step 3. 이벤트 객체 살펴보기 =====
// Step 2의 () => 를 (event) => 로 고치고, 함수 안 맨 끝에 console.log 두 줄을 더했어요.
likeButton.addEventListener('click', (event) => {
  likeCount = likeCount + 1;
  likeButton.textContent = `♥ ${likeCount}`;
  console.log(event.type);   // click
  console.log(event.target); // 누른 요소: <button class="like-btn" ...>
});

// ===== Step 4. 입력할 때마다 미리보기 =====
const nameInput = document.querySelector('.name-input');
const previewText = document.querySelector('.preview');

nameInput.addEventListener('input', (event) => {
  const typed = event.target.value; // 입력칸에 지금 들어 있는 글자
  previewText.textContent = `안녕하세요, ${typed}님!`;
});

// ===== Step 5. submit 이벤트 받기 =====
const guestForm = document.querySelector('.guest-form');
const formMessage = document.querySelector('.form-message'); // ← Step 6에서 추가

guestForm.addEventListener('submit', (event) => {
  // ===== Step 6. preventDefault로 새로고침 막기 =====
  event.preventDefault(); // 폼의 기본 동작(페이지 새로 열기)을 막아요
  console.log('제출!', nameInput.value);

  if (nameInput.value === '') {
    formMessage.textContent = '이름을 입력해 주세요.';
  } else {
    formMessage.textContent = `${nameInput.value}님, 방명록 고마워요!`;
    nameInput.value = '';                         // 입력칸 비우기
    previewText.textContent = '안녕하세요, 손님!'; // 미리보기도 처음으로
  }
});

// ===== Step 8. 탭 버튼에 이벤트 달기 =====
const tabButtons = document.querySelectorAll('.tab-btn');
const tabPanels = document.querySelectorAll('.tab-panel');

tabButtons.forEach((button, index) => {
  button.addEventListener('click', () => {
    // ① 전부 끄기
    tabButtons.forEach((otherButton) => otherButton.classList.remove('is-active'));
    tabPanels.forEach((panel) => {
      panel.hidden = true;
    });
    // ② 누른 것만 켜기 — 버튼과 내용은 같은 번호(index)끼리 짝
    button.classList.add('is-active');
    tabPanels[index].hidden = false;
  });
});

// ===== Step 9. 모달 열고 닫기 =====
const modal = document.querySelector('.modal');
const openModalButton = document.querySelector('.open-modal-btn');
const closeModalButton = document.querySelector('.close-modal-btn');

openModalButton.addEventListener('click', () => {
  modal.classList.add('is-open');
});

closeModalButton.addEventListener('click', () => {
  modal.classList.remove('is-open');
});

// ===== Step 10. 배경 클릭으로 닫기 =====
modal.addEventListener('click', (event) => {
  // 흰 상자 안을 눌러도 이 함수가 불려요. 진짜 "배경"을 눌렀을 때만 닫기
  if (event.target === modal) {
    modal.classList.remove('is-open');
  }
});

// ===== Step 11. 다크 모드 토글 =====
const themeButton = document.querySelector('.theme-btn');

themeButton.addEventListener('click', () => {
  // toggle 은 붙였으면 true, 뗐으면 false 를 돌려줘요
  const isDark = document.body.classList.toggle('dark');
  themeButton.textContent = isDark ? '☀️ 라이트 모드' : '🌙 다크 모드';
});
