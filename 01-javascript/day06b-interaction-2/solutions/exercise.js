// JS 인터랙션 ② 기본 과제 정답 예시

// TODO 1. "전부 숨기고, 고른 것만 보이기"를 함수로. 클릭·키보드·자동 넘김 세 곳에서 같이 써요.
const slides = document.querySelectorAll('.slide');
const slideStatus = document.querySelector('.slide-status');
let currentIndex = 0;

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.hidden = i !== index;
  });
  slideStatus.textContent = `${index + 1} / ${slides.length}`;
  currentIndex = index;
}

// TODO 2. % 로 끝에서 처음으로. (currentIndex - 1 + 개수) 는 0 에서 ‹ 를 눌러도 음수가 안 되게.
const prevButton = document.querySelector('.prev-btn');
const nextButton = document.querySelector('.next-btn');

function showNext() {
  showSlide((currentIndex + 1) % slides.length);
}

function showPrev() {
  showSlide((currentIndex - 1 + slides.length) % slides.length);
}

nextButton.addEventListener('click', showNext); // 괄호 없이 이름만! showNext() 로 쓰면 지금 바로 실행돼요
prevButton.addEventListener('click', showPrev);

// TODO 3. 키 입력은 포커스가 있는 요소에서 일어나 바깥(.carousel)까지 올라와요. 그래서 버튼 안쪽 어디서든 받을 수 있어요.
const carousel = document.querySelector('.carousel');

carousel.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowRight') {
    showNext();
  } else if (event.key === 'ArrowLeft') {
    showPrev();
  }
});

// TODO 4. 자동 넘김은 기본으로 꺼 두고, 켜고 끄는 버튼을 늘 둬요 (접근성: 움직이는 것은 멈출 수 있어야 해요)
const playButton = document.querySelector('.play-btn');
const slidesBox = document.querySelector('.slides');
let timerId = null;

function startAutoPlay() {
  timerId = setInterval(showNext, 3000);
  playButton.textContent = '자동 넘김 멈춤';
  slidesBox.setAttribute('aria-live', 'off');
}

function stopAutoPlay() {
  clearInterval(timerId);
  timerId = null;
  playButton.textContent = '자동 넘김 시작';
  slidesBox.setAttribute('aria-live', 'polite');
}

playButton.addEventListener('click', () => {
  if (timerId === null) {
    startAutoPlay();
  } else {
    stopAutoPlay();
  }
});

// TODO 5. showModal() 하나로: 어두운 막, 뒤 페이지 막기, Esc 닫기, 포커스 옮기기를 브라우저가 해 줘요
const dialog = document.querySelector('.product-dialog');
const openDialogButton = document.querySelector('.open-dialog-btn');
const closeDialogButton = document.querySelector('.close-dialog-btn');

openDialogButton.addEventListener('click', () => {
  dialog.showModal();
});

closeDialogButton.addEventListener('click', () => {
  dialog.close();
});

// TODO 6. 막을 누르면 target 이 dialog 자신. 안쪽은 .dialog-box 가 꽉 채워서 target 이 다른 요소예요.
dialog.addEventListener('click', (event) => {
  if (event.target === dialog) {
    dialog.close();
  }
});
