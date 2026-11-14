// JS 마무리 실습 — 따라 치기 완성본
// 막혔을 때 내 코드와 한 줄씩 비교하는 용도예요. 복사하지 말고 직접 쳐 보세요!
//
// 퍼블리싱 실습(W18~W20)에서 만든 페이지는 그대로 두고, 동작만 이 파일에 붙여요.
// 규칙은 Day 08과 같아요: "이벤트 → 상태(변수) 바꾸기 → 화면에 반영하는 함수 부르기"

// ===== Step 2. 모바일 메뉴 열고 닫기 =====
const menuButton = document.querySelector('.menu-btn');
const siteNav = document.querySelector('.site-nav');
let isMenuOpen = false; // 메뉴가 열려 있나? (상태)

// 상태를 보고 화면에 반영하는 함수
function renderMenu() {
  siteNav.classList.toggle('is-open', isMenuOpen);
  // 화면 읽기 프로그램에게 "지금 펼쳐졌어요/접혔어요"를 알려 줘요 (속성 값은 글자)
  menuButton.setAttribute('aria-expanded', isMenuOpen ? 'true' : 'false');
}

menuButton.addEventListener('click', () => {
  isMenuOpen = !isMenuOpen; // 열려 있으면 닫고, 닫혀 있으면 열기
  renderMenu();
});

// ===== Step 3. 링크를 누르거나 Esc를 누르면 메뉴 닫기 =====
const navLinks = document.querySelectorAll('.nav-link');

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    isMenuOpen = false;
    renderMenu();
  });
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && isMenuOpen) {
    isMenuOpen = false;
    renderMenu();
    menuButton.focus(); // 키보드 사용자가 길을 잃지 않게 메뉴 버튼으로 돌아가요
  }
});

// ===== Step 4. 슬라이드 보여 주는 함수 =====
const slider = document.querySelector('.slider');
const sliderTrack = document.querySelector('.slider-track');
const slides = document.querySelectorAll('.slide');
const sliderStatus = document.querySelector('.slider-status');
let currentIndex = 0; // 지금 보이는 슬라이드 번호 (0부터)

function showSlide(index) {
  // 마지막 다음은 처음으로, 처음 이전은 마지막으로 — 나머지(%)로 돌려요
  currentIndex = (index + slides.length) % slides.length;
  // 기차(track)를 한 칸(100%)씩 왼쪽으로 밀어요
  sliderTrack.style.transform = `translateX(-${currentIndex * 100}%)`;
  sliderStatus.textContent = `${currentIndex + 1} / ${slides.length}`;
  // 안 보이는 슬라이드는 화면 읽기 프로그램도 건너뛰게 해요
  slides.forEach((slide, i) => {
    slide.setAttribute('aria-hidden', i === currentIndex ? 'false' : 'true');
  });
}

showSlide(0); // 처음 상태를 한 번 그려 둬요

// ===== Step 5. 이전·다음 버튼 연결 =====
const prevButton = document.querySelector('.slider-prev');
const nextButton = document.querySelector('.slider-next');

prevButton.addEventListener('click', () => {
  showSlide(currentIndex - 1);
});

nextButton.addEventListener('click', () => {
  showSlide(currentIndex + 1);
});

// ===== Step 6. 키보드 화살표로 넘기기 =====
// 슬라이드 안의 버튼에 포커스가 있을 때만 반응해요 (페이지 전체를 막지 않게)
slider.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft') {
    showSlide(currentIndex - 1);
  }
  if (event.key === 'ArrowRight') {
    showSlide(currentIndex + 1);
  }
});

// ===== Step 7. 쿠폰 모달 열기 =====
const couponModal = document.querySelector('.modal');
const couponButton = document.querySelector('.coupon-btn');

couponButton.addEventListener('click', () => {
  // showModal: 뒤를 막고(배경 클릭·Tab 이동 안 됨), Esc로 닫히고, 안쪽 버튼에 포커스가 가요
  couponModal.showModal();
});

// ===== Step 8. 모달 닫기 — 닫기 버튼과 배경 클릭 =====
const modalCloseButton = document.querySelector('.modal-close');

modalCloseButton.addEventListener('click', () => {
  couponModal.close(); // 닫히면 포커스는 "쿠폰 받기" 버튼으로 돌아가요
});

couponModal.addEventListener('click', (event) => {
  // 흰 상자(.modal-box) 바깥 = dialog 자신을 눌렀을 때만 닫기 (Day 06 모달과 같은 생각)
  if (event.target === couponModal) {
    couponModal.close();
  }
});

// ===== Step 9. 자주 묻는 질문 — 하나만 열기 =====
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
