// JS 종합 복습 — 손으로 풀기 완성본 (quiz.html 에 연결)
// 막혔을 때 내 코드와 한 줄씩 비교하는 용도예요. 복사하지 말고 직접 쳐 보세요!

// ===== Step 2. 이벤트는 예약이에요 =====
console.log('A');
const quizButton = document.querySelector('.quiz-btn');
quizButton.addEventListener('click', () => {
  console.log('B'); // 버튼을 "누를 때마다" 실행돼요
});
console.log('C');
// 페이지를 열면: A, C   /   버튼을 누르면 그때 B

// ===== Step 3. 글자와 클래스 바꾸기 =====
const quizText = document.querySelector('.quiz-text');
quizText.textContent = '<b>할인</b> 중';
console.log(quizText.textContent); // <b>할인</b> 중  — 태그도 그냥 글자
quizText.innerHTML = '<b>할인</b> 중';
console.log(quizText.textContent); // 할인 중  — 진짜 <b> 태그가 되어서 글자만 읽혀요
console.log(quizText.classList.toggle('is-active')); // true  — 없어서 붙였어요
console.log(quizText.classList.toggle('is-active')); // false — 있어서 뗐어요

// ===== Step 4. 상태를 여러 번 바꿔도 =====
let count = 0;
function renderCount() {
  console.log(`render: ${count}`);
}
count = count + 1;
count = count + 1;
renderCount(); // render: 2 — 화면은 render 를 부른 "그때"의 상태로 그려져요

// ===== Step 5. async 함수의 실행 순서 =====
console.log('1. 시작');
async function loadQuiz() {
  console.log('2. 불러오기 시작');
  const response = await fetch('./data/products.json'); // 여기서 기다리는 동안 함수 "밖"의 다음 줄이 먼저 실행돼요
  const data = await response.json();
  console.log('3. 받은 개수:', data.length);
}
loadQuiz();
console.log('4. 끝?');
// 1. 시작 → 2. 불러오기 시작 → 4. 끝? → 3. 받은 개수: 8

// ===== Step 6. 없는 파일과 try...catch =====
async function loadMissing() {
  try {
    const response = await fetch('./data/nothing.json');
    console.log('ok?', response.ok, response.status); // ok? false 404 — fetch 는 404 여도 실패로 치지 않아요
    if (!response.ok) {
      throw new Error('없는 파일');
    }
    console.log('여기는 나올까?'); // 안 나와요 — throw 를 만나면 바로 catch 로
  } catch (error) {
    console.log('catch:', error.message); // catch: 없는 파일
  }
}
loadMissing();
// (Step 5 의 "3. 받은 개수" 와 이 줄들 중 무엇이 먼저 나올지는 그때그때 달라요. 둘 다 파일을 기다리는 중이라 먼저 도착한 쪽이 먼저예요)
