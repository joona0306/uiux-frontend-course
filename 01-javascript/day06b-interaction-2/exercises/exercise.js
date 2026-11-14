// JS 인터랙션 ② 기본 과제 — 가을 추천 슬라이드와 사이즈 안내
// TODO 아래 빈 줄에 코드를 직접 쳐서 채워 보세요. 하나 채울 때마다 저장하고 화면에서 눌러 보세요.

// TODO 1. 번호(index)를 받아 그 슬라이드만 보여 주는 showSlide 함수를 만드세요.
//   - .slide 를 모두 찾아 forEach: 그 번호만 hidden = false, 나머지는 true
//   - .slide-status 글자를 '2 / 4' 처럼 (사람은 1부터 세요)
//   - 지금 번호를 기억하는 let currentIndex 도 바꿔 주세요. (함수 밖, 위에 let currentIndex = 0; 으로 만들기)
//   확인: 맨 아래에 showSlide(3); 을 잠깐 쓰면 캔버스 토트백, '4 / 4' (확인 후 지우기)


// TODO 2. showNext, showPrev 함수를 만들고 › / ‹ 버튼(.next-btn, .prev-btn)에 연결하세요.
//   - 마지막에서 › 는 처음으로, 처음에서 ‹ 는 마지막으로 (나머지 % 사용)
//   - 리스너에는 함수 이름만 넘겨도 돼요: addEventListener('click', showNext)


// TODO 3. 슬라이드 영역(.carousel)에 keydown 을 달아 → 키는 showNext, ← 키는 showPrev


// TODO 4. 자동 넘김 버튼(.play-btn)을 만드세요.
//   - let timerId = null; (멈춰 있으면 null)
//   - 시작: timerId = setInterval(showNext, 3000); 버튼 글자 '자동 넘김 멈춤', .slides 의 aria-live 는 'off'
//   - 멈춤: clearInterval(timerId); timerId = null; 버튼 글자 '자동 넘김 시작', aria-live 는 'polite'
//   - 버튼을 누를 때 timerId 가 null 이면 시작, 아니면 멈춤


// TODO 5. '사이즈 안내 보기'(.open-dialog-btn)를 누르면 dialog(.product-dialog)를 showModal() 로 열고,
//   '닫기'(.close-dialog-btn)를 누르면 close() 로 닫으세요.
//   확인: 열린 상태에서 Esc 키도 눌러 보세요. (코드를 안 썼는데 닫혀요!)


// TODO 6. dialog 바깥의 어두운 막을 누르면 닫히게 하세요.
//   - dialog 에 click: event.target 이 dialog 자신일 때만 close()
//   확인: 사이즈 표나 글자를 누르면 닫히지 "않아야" 해요.
