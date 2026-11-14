// JS 점검 실습 2 정답 예시 — 인터랙션

// TODO 1. getAttribute 는 글자를 돌려줘요 → 'true' 와 비교. 화면(hidden)과 상태(aria-expanded)를 같은 값으로
const accordionButtons = document.querySelectorAll('.accordion-btn');
const accordionPanels = document.querySelectorAll('.accordion-panel');

accordionButtons.forEach((button, index) => {
  button.addEventListener('click', () => {
    const isOpen = button.getAttribute('aria-expanded') === 'true';
    button.setAttribute('aria-expanded', !isOpen);
    accordionPanels[index].hidden = isOpen;
  });
});

// TODO 2. show() 가 아니라 showModal() — 그래야 뒤 페이지가 비활성되고 Esc 로도 닫혀요
const noticeDialog = document.querySelector('.notice-dialog');
const openDialogButton = document.querySelector('.open-dialog-btn');
const closeDialogButton = document.querySelector('.close-dialog-btn');

openDialogButton.addEventListener('click', () => {
  noticeDialog.showModal();
});

closeDialogButton.addEventListener('click', () => {
  noticeDialog.close();
});

// TODO 3. 막을 누르면 target 이 dialog 자신. 안쪽은 .dialog-box 가 꽉 채워요 (style.css 의 padding: 0)
noticeDialog.addEventListener('click', (event) => {
  if (event.target === noticeDialog) {
    noticeDialog.close();
  }
});
