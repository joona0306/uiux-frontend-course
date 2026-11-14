// JS 마무리 실습 — 기본 과제: READING ROOM 북카페 페이지에 동작 붙이기
// 이 페이지는 MY SHOP 예제와 클래스 이름이 같아요(.menu-btn, .slider-track, .modal ...).
// 오늘 따라 친 코드를 보지 않고, 아래 TODO를 순서대로 채워 보세요.
// TODO 줄은 지우지 말고, 그 아래 빈 줄에 코드를 치세요.

// TODO 1. 모바일 메뉴 열고 닫기
// - .menu-btn, .site-nav 를 찾고, 상태 변수 isMenuOpen(처음엔 false)을 만드세요.
// - renderMenu(): .site-nav 에 is-open 클래스를 붙이거나 떼고, 버튼의 aria-expanded 를 'true'/'false' 로 바꾸기
// - 버튼을 누르면 상태를 뒤집고(!) renderMenu() 부르기
// 확인: 폭 375px에서 "메뉴" → 링크 4개가 펼쳐지고, Elements 패널에서 aria-expanded="true"


// TODO 2. 메뉴 링크를 누르거나 Esc를 누르면 메뉴 닫기
// - .nav-link 를 모두 찾아(querySelectorAll) 누르면 닫히게
// - document 에 keydown: event.key 가 'Escape' 이고 메뉴가 열려 있으면 닫고, menuButton.focus()


// TODO 3. 슬라이드 보여 주는 함수 showSlide 만들기
// - .slider, .slider-track, .slide(전부), .slider-status 를 찾고 currentIndex(처음 0)를 만드세요.
// - showSlide(index): currentIndex = (index + 장 수) % 장 수
//   track 의 style.transform 을 `translateX(-${currentIndex * 100}%)` 로,
//   status 글자를 "2 / 3" 모양으로, 안 보이는 슬라이드에 aria-hidden="true"
// - 맨 끝에서 showSlide(0) 한 번 부르기


// TODO 4. 이전·다음 버튼과 화살표 키 연결
// - .slider-prev → showSlide(currentIndex - 1), .slider-next → showSlide(currentIndex + 1)
// - .slider 에 keydown: 'ArrowLeft' / 'ArrowRight'


// TODO 5. 쿠폰 모달 열고 닫기 (닫기 버튼, 배경 클릭)
// - .coupon-btn 을 누르면 .modal 의 showModal()
// - .modal-close 를 누르면 close()
// - .modal 자신을 눌렀을 때(event.target === 모달)만 close()


// TODO 6. 자주 묻는 질문 — 하나만 열기
// - .faq-item(<details>)마다 'toggle' 이벤트를 달고,
//   이 항목이 열렸으면(item.open) 나머지 항목의 open 을 false 로

