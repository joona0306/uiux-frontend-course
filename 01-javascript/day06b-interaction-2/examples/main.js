// JS 인터랙션 ② 따라 치기 완성본
// 막혔을 때 내 코드와 한 줄씩 비교하는 용도예요. 복사하지 말고 직접 쳐 보세요!
// (Step 1, 2, 7 은 HTML 만 치는 단계라 index.html 에 있어요.)

// ===== Step 3. 슬라이드 하나만 보여 주는 함수 만들기 =====
const slides = document.querySelectorAll('.slide');
const slideStatus = document.querySelector('.slide-status');
let currentIndex = 0; // 지금 보이는 슬라이드 번호 (바뀌는 값이라 let)

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.hidden = i !== index; // 고른 번호만 보이고 나머지는 숨기기
  });
  slideStatus.textContent = `${index + 1} / ${slides.length}`; // 사람은 1부터 세요
  currentIndex = index;
}

// ===== Step 4. 이전·다음 버튼 연결하기 =====
const prevButton = document.querySelector('.prev-btn');
const nextButton = document.querySelector('.next-btn');

function showNext() {
  showSlide((currentIndex + 1) % slides.length); // 마지막 다음은 처음으로
}

function showPrev() {
  showSlide((currentIndex - 1 + slides.length) % slides.length); // 처음 이전은 마지막으로
}

nextButton.addEventListener('click', showNext); // 함수 이름만 넘겨요 (괄호 없이!)
prevButton.addEventListener('click', showPrev);

// ===== Step 5. 키보드 ←/→ 로 넘기기 =====
const carousel = document.querySelector('.carousel');

carousel.addEventListener('keydown', (event) => {
  // 슬라이드 영역 안(버튼 등)에 포커스가 있을 때만 키가 들어와요
  if (event.key === 'ArrowRight') {
    showNext();
  } else if (event.key === 'ArrowLeft') {
    showPrev();
  }
});

// ===== Step 6. 자동 넘김과 멈춤 버튼 =====
const playButton = document.querySelector('.play-btn');
const slidesBox = document.querySelector('.slides');
let timerId = null; // 자동 넘김 타이머 번호. 멈춰 있으면 null

function startAutoPlay() {
  timerId = setInterval(showNext, 3000); // 3000ms(3초)마다 showNext 를 불러요
  playButton.textContent = '자동 넘김 멈춤';
  slidesBox.setAttribute('aria-live', 'off'); // 저절로 바뀔 때는 화면 읽기 프로그램이 매번 읽지 않게
}

function stopAutoPlay() {
  clearInterval(timerId); // 타이머 끄기
  timerId = null;
  playButton.textContent = '자동 넘김 시작';
  slidesBox.setAttribute('aria-live', 'polite'); // 사용자가 직접 넘길 때는 바뀐 내용을 알려 줘요
}

playButton.addEventListener('click', () => {
  if (timerId === null) {
    startAutoPlay();
  } else {
    stopAutoPlay();
  }
});

// ===== Step 8. showModal 과 close 로 열고 닫기 =====
const dialog = document.querySelector('.product-dialog');
const openDialogButton = document.querySelector('.open-dialog-btn');
const closeDialogButton = document.querySelector('.close-dialog-btn');

openDialogButton.addEventListener('click', () => {
  dialog.showModal(); // 모달로 열기: 뒤는 막이 덮고, 뒤 페이지는 누를 수 없어요. Esc 로 닫기는 브라우저가 해 줘요
});

closeDialogButton.addEventListener('click', () => {
  dialog.close();
});

// ===== Step 9. 바깥(막) 클릭으로 닫기 =====
dialog.addEventListener('click', (event) => {
  // 막(::backdrop)을 누르면 target 이 dialog 자신이에요.
  // 안쪽은 .dialog-box 가 꽉 채우고 있어서, 안쪽을 누르면 target 이 dialog 가 아니에요.
  if (event.target === dialog) {
    dialog.close();
  }
});
