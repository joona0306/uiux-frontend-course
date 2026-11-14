// Day 06 도전 과제 정답 예시 — 이미지 갤러리 모달

const thumbs = document.querySelectorAll('.thumb');
const modal = document.querySelector('.modal');
const modalImage = document.querySelector('.modal-image');
const modalCaption = document.querySelector('.modal-caption');
const closeButton = document.querySelector('.close-btn');

// 3. 닫는 코드는 세 곳에서 쓰니까 함수 하나로 묶어요
function closeModal() {
  modal.classList.remove('is-open');
}

// 1. 썸네일마다 click — 누른 썸네일의 src, alt 를 모달에 옮겨 담아요
thumbs.forEach((thumb) => {
  thumb.addEventListener('click', () => {
    modalImage.src = thumb.src;
    modalImage.alt = thumb.alt;
    modalCaption.textContent = thumb.alt;
    modal.classList.add('is-open');
  });
});

// 2-① 닫기 버튼
// 함수 이름만 넘겨요 (괄호 없이!). closeModal() 처럼 괄호를 붙이면 지금 바로 실행되고 그 결과(undefined)가 넘어가요.
// () => { closeModal(); } 로 써도 똑같이 동작해요.
closeButton.addEventListener('click', closeModal);

// 2-② 배경 클릭 — 흰 상자 안을 눌러도 modal 의 click 이 불리므로, 진짜 배경(modal 자신)인지 확인
modal.addEventListener('click', (event) => {
  if (event.target === modal) {
    closeModal();
  }
});

// 2-③ Esc 키 — 키보드 이벤트는 어디에 초점이 있든 받도록 document 에 달아요
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeModal();
  }
});
