// JS 인터랙션 ① 기본 과제 — 캔버스 스니커즈 상세 페이지
// TODO 아래 빈 줄에 코드를 직접 쳐서 채워 보세요. 하나 채울 때마다 저장하고 화면에서 눌러 보세요.
// 메뉴 버튼은 창이 좁을 때(768px 미만)만 보여요. F12 를 연 채로 창 폭을 줄이거나, 기기 모드로 확인하세요.

// TODO 1. 메뉴 버튼(.menu-btn)을 누르면
//   - .site-nav 에 is-open 클래스를 붙였다 떼고 (classList.toggle 은 붙였으면 true 를 돌려줘요)
//   - 버튼의 aria-expanded 를 그 값으로 바꾸고 (setAttribute)
//   - 버튼 글자를 열렸으면 '닫기', 닫혔으면 '메뉴' 로 바꾸세요.
//   확인: F12 → Elements 에서 버튼의 aria-expanded="true" / "false" 가 바뀌는지 보세요.


// TODO 2. 메뉴가 열려 있을 때 Esc 키를 누르면 메뉴를 닫으세요.
//   - document 에 keydown, event.key === 'Escape'
//   - is-open 떼기, aria-expanded 는 false, 글자는 '메뉴', 그리고 menuButton.focus()


// TODO 3. 탭 번호(index)를 받아 그 탭만 고르는 selectTab 함수를 만드세요.
//   - 모든 .tab-btn 을 돌며: 고른 번호면 aria-selected 는 true, tabIndex 는 0 / 아니면 false, -1
//   - 같은 번호의 .tab-panel 만 hidden = false, 나머지는 true
//   확인: 맨 아래에 selectTab(2); 를 잠깐 써 보면 '리뷰' 탭이 골라져요. (확인 후 지우기)


// TODO 4. 탭 버튼을 누르면 selectTab(그 버튼의 번호) 를 부르세요.


// TODO 5. 탭 버튼에 keydown 을 달아, → 키는 다음 탭, ← 키는 이전 탭으로 옮기세요.
//   - 끝에서 → 를 누르면 처음으로, 처음에서 ← 를 누르면 끝으로 (나머지 % 사용)
//   - 옮긴 탭에 focus() 도 해 주세요. 다른 키는 아무것도 하지 않아요 (return)


// TODO 6. 자주 묻는 질문(.accordion-btn)을 누르면 열고 닫으세요.
//   - 지금 열려 있는지: button.getAttribute('aria-expanded') === 'true'  (글자 'true' 와 비교!)
//   - aria-expanded 를 반대로, 같은 번호 .accordion-panel 의 hidden 도 반대로
