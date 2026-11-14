// Day 06 도전 과제 — 이미지 갤러리 모달 (challenge.html 을 Live Server 로 여세요)
// 이번엔 TODO가 없어요. 아래 요구사항을 보고 직접 설계해 보세요.
//
// 1. 썸네일(.thumb)을 누르면 모달(.modal)이 열리고(is-open 클래스),
//    모달의 큰 이미지(.modal-image)와 설명(.modal-caption)이 "누른 썸네일"의 것으로 바뀌어야 해요.
//    힌트: querySelectorAll('.thumb') → forEach → 각 썸네일에 click
//          누른 썸네일의 주소와 설명은 thumb.src, thumb.alt 로 읽을 수 있어요. (event.target 을 써도 돼요)
//
// 2. 아래 세 가지 방법 모두로 모달이 닫혀야 해요.
//    ① 닫기 버튼(.close-btn)  ② 어두운 배경 클릭(흰 상자 안을 누르면 닫히면 안 돼요)  ③ 키보드 Esc 키
//    힌트 ③: 키보드는 document 에 'keydown' 이벤트를 달아요.
//           event.key 에 누른 키 이름이 들어 있어요. Esc 키는 'Escape' 예요.
//           (console.log(event.key) 로 여러 키를 눌러 이름을 먼저 확인해 보세요)
//
// 3. (더 해 보기) 닫는 코드가 세 군데에서 반복되죠? closeModal 이라는 함수 하나로 묶어 보세요.
//    리스너에 넘길 때: () => { closeModal(); } 또는 함수 이름만 closeModal (괄호 없이! 괄호를 붙이면 바로 실행돼요)
