// JS 인터랙션 ② 도전 과제 — 더 친절한 슬라이드
// 이번엔 TODO가 없어요. 먼저 기본 과제를 끝낸 exercise.js 내용을 "전부" 이 파일에 복사해 놓고 시작하세요.
// (challenge.html 은 challenge.js 하나만 연결해요. 점 버튼 4개가 더 들어 있어요.)
//
// 1. 점 버튼(.dot-btn)을 누르면 그 번호의 슬라이드로 바로 가기
//    - 지금 슬라이드의 점에만 aria-current="true", 나머지 점에서는 속성을 지우기 (removeAttribute)
//    - 힌트: 점 모양 바꾸기는 showSlide 함수 "안"에서 하면, ›·‹·키보드·자동 넘김 어디로 넘겨도 점이 맞아요
//
// 2. 자동 넘김이 켜져 있을 때 마우스를 슬라이드 위에 올리면 잠깐 멈추고, 마우스가 나가면 다시 넘기기
//    - 이벤트 이름: 'mouseenter'(들어옴), 'mouseleave'(나감)
//    - 주의: 사용자가 '멈춤' 버튼으로 끈 상태라면, 마우스가 나가도 다시 켜지면 안 돼요
//    - 힌트: "사용자가 켰는지"를 기억하는 let isAutoPlayOn = false; 를 하나 더 두고,
//            마우스로 잠깐 멈출 때는 clearInterval 만 하세요
//    - 주의: 다시 켜기 전에 이미 켜져 있는지 확인하세요 (timerId === null 일 때만 setInterval). 타이머가 두 개 돌면 점점 빨라져요
//
// 3. 사용자가 운영체제에서 "동작 줄이기"를 켰다면 자동 넘김 버튼을 숨기기
//    - window.matchMedia('(prefers-reduced-motion: reduce)').matches 가 true 면 켜져 있는 거예요
//    - 숨기기는 playButton.hidden = true;
//    - 확인: F12 → 오른쪽 위 ⋮ → More tools → Rendering → "Emulate CSS media feature prefers-reduced-motion"
//            (Chrome 메뉴 이름은 버전에 따라 조금 다를 수 있어요)
//
// 4. (HTML만) challenge.html 의 dialog 닫기 버튼을 <form method="dialog"> 로 감싸 보세요.
//    - <form method="dialog"><button class="close-dialog-btn" type="submit">닫기</button></form>
//    - 그 안의 버튼을 누르면 JS 없이 dialog 가 닫혀요 (MDN <dialog> 문서). 그러면 닫기 버튼 리스너는 지워도 돼요.
