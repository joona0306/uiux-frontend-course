// Day 06 기본 과제 — 상품 상세 페이지 인터랙션
// TODO 아래 빈 줄에 코드를 직접 쳐서 채워 보세요. 하나 채울 때마다 저장하고 화면에서 눌러 보세요.

// TODO 1. 다크 모드 버튼(.theme-btn)을 누르면 body 에 dark 클래스가 붙었다 떨어지게 하세요.
//   버튼 글자도 다크 모드일 때 '☀️ 라이트 모드', 아닐 때 '🌙 다크 모드' 로 바꾸세요.
//   힌트: classList.toggle 은 붙였으면 true, 뗐으면 false 를 돌려줘요.


// TODO 2. 수량 버튼을 만드세요.
//   - quantity 변수를 1 로 시작 (바뀌는 값이니 let)
//   - + 버튼(.plus-btn): 1 늘리고 .qty-number 글자 바꾸기
//   - − 버튼(.minus-btn): 1 줄이되, 1 보다 작아지지 않게 (if 사용)
//   예상 결과: + 두 번 → 3, − 다섯 번 → 1 에서 멈춤


// TODO 3. 탭 메뉴를 만드세요. (.tab-btn 과 .tab-panel 은 같은 번호끼리 짝이에요)
//   순서: ① 모든 버튼에서 is-active 떼고, 모든 내용 숨기기 ② 누른 버튼에 is-active, 같은 번호 내용 보이기


// TODO 4. 리뷰 입력칸(.review-input)에 글자를 칠 때마다 .char-count 를 '7/50' 처럼 바꾸세요.
//   힌트: input 이벤트, event.target.value.length (문자열의 글자 수)


// TODO 5. 리뷰 폼(.review-form)을 제출하면
//   - 새로고침되지 않게 막고 (preventDefault)
//   - 입력칸이 비어 있으면 .review-message 에 '리뷰를 입력해 주세요.' 를 보여 주고
//   - 아니면 <li> 를 만들어 리뷰 글자를 넣고 .review-list 에 append, 입력칸과 글자 수(0/50)를 처음으로 되돌리고
//     .review-message 는 빈 글자('')로 지우세요.
//   주의: 리뷰는 사용자가 쓴 글자이니 innerHTML 이 아니라 textContent 로 넣어요.
