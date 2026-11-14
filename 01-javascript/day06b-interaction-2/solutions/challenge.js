// JS 인터랙션 ② 도전 과제 정답 예시
// 기본 과제 정답에 점 버튼, 마우스 올리면 잠깐 멈춤, 동작 줄이기 대응을 더했어요.
// (도전 4 는 challenge.html 의 <form method="dialog"> 로 해결 → 닫기 버튼 리스너가 필요 없어요)

const slides = document.querySelectorAll('.slide');
const slideStatus = document.querySelector('.slide-status');
const dotButtons = document.querySelectorAll('.dot-btn');
let currentIndex = 0;

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.hidden = i !== index;
  });

  // 1. 점 모양도 여기서 → 어떤 방법으로 넘겨도 점이 맞아요
  dotButtons.forEach((dot, i) => {
    if (i === index) {
      dot.setAttribute('aria-current', 'true');
    } else {
      dot.removeAttribute('aria-current'); // 속성 자체를 지우기
    }
  });

  slideStatus.textContent = `${index + 1} / ${slides.length}`;
  currentIndex = index;
}

const prevButton = document.querySelector('.prev-btn');
const nextButton = document.querySelector('.next-btn');

function showNext() {
  showSlide((currentIndex + 1) % slides.length);
}

function showPrev() {
  showSlide((currentIndex - 1 + slides.length) % slides.length);
}

nextButton.addEventListener('click', showNext);
prevButton.addEventListener('click', showPrev);

// 1. 점 버튼 — 버튼과 슬라이드는 같은 번호끼리 짝
dotButtons.forEach((dot, index) => {
  dot.addEventListener('click', () => {
    showSlide(index);
  });
});

const carousel = document.querySelector('.carousel');

carousel.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowRight') {
    showNext();
  } else if (event.key === 'ArrowLeft') {
    showPrev();
  }
});

// ----- 자동 넘김 -----
const playButton = document.querySelector('.play-btn');
const slidesBox = document.querySelector('.slides');
let timerId = null;
let isAutoPlayOn = false; // 2. "사용자가 켰는지" (마우스로 잠깐 멈춘 것과 구분)

function startAutoPlay() {
  isAutoPlayOn = true;
  clearInterval(timerId); // 혹시 남아 있는 타이머가 있으면 먼저 끄기 (타이머가 두 개 돌면 점점 빨라져요)
  timerId = setInterval(showNext, 3000);
  playButton.textContent = '자동 넘김 멈춤';
  slidesBox.setAttribute('aria-live', 'off');
}

function stopAutoPlay() {
  isAutoPlayOn = false;
  clearInterval(timerId);
  timerId = null;
  playButton.textContent = '자동 넘김 시작';
  slidesBox.setAttribute('aria-live', 'polite');
}

playButton.addEventListener('click', () => {
  if (isAutoPlayOn) {
    stopAutoPlay();
  } else {
    startAutoPlay();
  }
});

// 2. 마우스가 들어오면 타이머만 잠깐 끄고(isAutoPlayOn 은 그대로), 나가면 켜져 있던 경우에만 다시
carousel.addEventListener('mouseenter', () => {
  clearInterval(timerId);
  timerId = null;
});

carousel.addEventListener('mouseleave', () => {
  // 다시 켜기 전에 이미 켜져 있는지 확인 (timerId 가 null 일 때만 새로 켜기)
  if (isAutoPlayOn && timerId === null) {
    timerId = setInterval(showNext, 3000);
  }
});

// 3. "동작 줄이기"를 켠 사용자에게는 자동 넘김 자체를 내놓지 않아요
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (prefersReducedMotion) {
  playButton.hidden = true;
}

// ----- dialog -----
const dialog = document.querySelector('.product-dialog');
const openDialogButton = document.querySelector('.open-dialog-btn');

openDialogButton.addEventListener('click', () => {
  dialog.showModal();
});

dialog.addEventListener('click', (event) => {
  if (event.target === dialog) {
    dialog.close();
  }
});
