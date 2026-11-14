// JS 종합 복습 도전 과제 — 더 친절한 장바구니
// 이번엔 TODO가 없어요. 먼저 기본 과제를 끝낸 exercise.js 내용을 "전부" 이 파일에 복사해 놓고 시작하세요.
// (challenge.html 에는 무료 배송 안내 자리와 비우기 확인 <dialog> 가 더 들어 있어요.)
//
// 1. 무료 배송까지 남은 금액 보여 주기 (.free-shipping-note)
//    - 상품 합계가 0원보다 크고 5만 원보다 작으면: '무료 배송까지 11,000원 남았어요' 처럼 보이기
//    - 그 밖에는 숨기기 (hidden)
//    - 힌트: renderCart 안에서 계산하면 담기·빼기·비우기 어디서든 맞아요
//
// 2. 장바구니 줄마다 '+' 버튼 넣기
//    - createCartLine 안에서 '빼기' 버튼처럼 만들고(클래스 plus-btn), 누르면 addToCart(그 상품 id)
//    - aria-label 은 '린넨 셔츠 하나 더' 처럼 상품 이름을 넣어요
//
// 3. '장바구니 비우기'를 누르면 바로 비우지 말고 확인 창(.confirm-dialog)을 showModal() 로 열기
//    - 확인 창의 버튼은 <form method="dialog"> 안에 있어서, 누르면 JS 없이 창이 닫혀요
//    - 닫힐 때 'close' 이벤트가 일어나요. 그때 dialog.returnValue 가 누른 버튼의 value('cancel' 또는 'confirm')예요
//    - 'confirm' 일 때만 비우기 (MDN <dialog> 문서의 returnValue 설명)
//    - 주의: 확인 창 버튼은 class 가 dialog-btn 이라 .clear-btn 과 헷갈리지 않아요
//    - 주의 2: Esc 로 닫으면 returnValue 가 바뀌지 않아요. 지난번 값이 남지 않게, 열기 직전에 returnValue = '' 로 지워 두세요
