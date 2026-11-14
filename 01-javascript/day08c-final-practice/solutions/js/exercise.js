// JS 마무리 실습 — 기본 과제 정답 (READING ROOM 북카페)
// 클래스 이름이 MY SHOP 예제와 같아서, 따라 친 코드와 거의 같아요.
// "같은 클래스 이름 = 같은 JS를 다시 쓸 수 있다" 가 퍼블리싱과 개발이 이어지는 지점이에요.

// TODO 1. 모바일 메뉴 열고 닫기
const menuButton = document.querySelector('.menu-btn');
const siteNav = document.querySelector('.site-nav');
let isMenuOpen = false;

function renderMenu() {
  siteNav.classList.toggle('is-open', isMenuOpen);
  // aria-expanded 는 글자 'true' / 'false' 로 넣어요
  menuButton.setAttribute('aria-expanded', isMenuOpen ? 'true' : 'false');
}

menuButton.addEventListener('click', () => {
  isMenuOpen = !isMenuOpen;
  renderMenu();
});

// TODO 2. 메뉴 링크를 누르거나 Esc를 누르면 메뉴 닫기
const navLinks = document.querySelectorAll('.nav-link');

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    isMenuOpen = false;
    renderMenu();
  });
});

document.addEventListener('keydown', (event) => {
  // 메뉴가 열려 있을 때만 — 닫혀 있는데 포커스를 옮기면 사용자가 놀라요
  if (event.key === 'Escape' && isMenuOpen) {
    isMenuOpen = false;
    renderMenu();
    menuButton.focus();
  }
});

// TODO 3. 슬라이드 보여 주는 함수 showSlide 만들기
const slider = document.querySelector('.slider');
const sliderTrack = document.querySelector('.slider-track');
const slides = document.querySelectorAll('.slide');
const sliderStatus = document.querySelector('.slider-status');
let currentIndex = 0;

function showSlide(index) {
  // -1 → 마지막, 3(장 수) → 0 으로 돌려요. 나머지(%)는 Day 01에서 배웠어요
  currentIndex = (index + slides.length) % slides.length;
  sliderTrack.style.transform = `translateX(-${currentIndex * 100}%)`;
  sliderStatus.textContent = `${currentIndex + 1} / ${slides.length}`;
  slides.forEach((slide, i) => {
    slide.setAttribute('aria-hidden', i === currentIndex ? 'false' : 'true');
  });
}

showSlide(0);

// TODO 4. 이전·다음 버튼과 화살표 키 연결
const prevButton = document.querySelector('.slider-prev');
const nextButton = document.querySelector('.slider-next');

prevButton.addEventListener('click', () => {
  showSlide(currentIndex - 1);
});

nextButton.addEventListener('click', () => {
  showSlide(currentIndex + 1);
});

slider.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft') {
    showSlide(currentIndex - 1);
  }
  if (event.key === 'ArrowRight') {
    showSlide(currentIndex + 1);
  }
});

// TODO 5. 쿠폰 모달 열고 닫기 (닫기 버튼, 배경 클릭)
const couponModal = document.querySelector('.modal');
const couponButton = document.querySelector('.coupon-btn');
const modalCloseButton = document.querySelector('.modal-close');

couponButton.addEventListener('click', () => {
  couponModal.showModal(); // show() 가 아니라 showModal() 이라야 뒤가 막히고 Esc 가 돼요
});

modalCloseButton.addEventListener('click', () => {
  couponModal.close();
});

couponModal.addEventListener('click', (event) => {
  // dialog 의 안쪽 여백을 0으로 두고 .modal-box 가 내용을 감싸서,
  // "dialog 자신을 눌렀다 = 바깥 어두운 배경을 눌렀다" 가 돼요
  if (event.target === couponModal) {
    couponModal.close();
  }
});

// TODO 6. 자주 묻는 질문 — 하나만 열기
const faqItems = document.querySelectorAll('.faq-item');

// 방금 연 항목(openedItem)만 빼고 나머지를 접는 함수
function closeOtherFaqs(openedItem) {
  faqItems.forEach((other) => {
    if (other !== openedItem) {
      other.open = false; // 나머지는 접기
    }
  });
}

faqItems.forEach((item) => {
  // toggle: <details>가 열리거나 닫힌 "뒤에" 일어나는 이벤트
  item.addEventListener('toggle', () => {
    if (item.open) {
      closeOtherFaqs(item);
    }
  });
});
