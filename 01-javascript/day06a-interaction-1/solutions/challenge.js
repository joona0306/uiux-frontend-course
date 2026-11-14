// JS 인터랙션 ① 도전 과제 정답 예시
// 기본 과제 정답에 Home/End 키, "하나만 열리는" 아코디언, 링크 누르면 메뉴 닫기를 더했어요.

// ----- 모바일 메뉴 -----
const menuButton = document.querySelector('.menu-btn');
const siteNav = document.querySelector('.site-nav');
const menuLinks = document.querySelectorAll('.menu-list a');

// 3-더 해 보기. 닫는 코드가 두 곳(Esc, 링크)에서 같으니 함수 하나로
function closeMenu() {
  siteNav.classList.remove('is-open');
  menuButton.setAttribute('aria-expanded', false);
  menuButton.textContent = '메뉴';
}

menuButton.addEventListener('click', () => {
  const isOpen = siteNav.classList.toggle('is-open');
  menuButton.setAttribute('aria-expanded', isOpen);
  menuButton.textContent = isOpen ? '닫기' : '메뉴';
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && siteNav.classList.contains('is-open')) {
    closeMenu();
    menuButton.focus(); // Esc 로 닫을 때만 버튼으로 돌아가요 (링크는 이동한 곳에 포커스가 있어야 하니까)
  }
});

// 3. 링크를 누르면 닫기 — 함수 이름만 넘겨요 (괄호 없이!)
menuLinks.forEach((link) => {
  link.addEventListener('click', closeMenu);
});

// ----- 탭 -----
const tabButtons = document.querySelectorAll('.tab-btn');
const tabPanels = document.querySelectorAll('.tab-panel');

function selectTab(index) {
  tabButtons.forEach((button, i) => {
    const isSelected = i === index;
    button.setAttribute('aria-selected', isSelected);
    button.tabIndex = isSelected ? 0 : -1;
    tabPanels[i].hidden = !isSelected;
  });
}

tabButtons.forEach((button, index) => {
  button.addEventListener('click', () => {
    selectTab(index);
  });
});

tabButtons.forEach((button, index) => {
  button.addEventListener('keydown', (event) => {
    let nextIndex;
    if (event.key === 'ArrowRight') {
      nextIndex = (index + 1) % tabButtons.length;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + tabButtons.length) % tabButtons.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;                     // 1. 처음 탭
    } else if (event.key === 'End') {
      nextIndex = tabButtons.length - 1; // 1. 마지막 탭 (마지막 번호는 개수 - 1)
    } else {
      return;
    }
    event.preventDefault(); // Home/End 는 원래 페이지를 맨 위/맨 아래로 스크롤해요. 탭 안에서는 막아요
    selectTab(nextIndex);
    tabButtons[nextIndex].focus();
  });
});

// ----- 아코디언: 한 번에 하나만 -----
const accordionButtons = document.querySelectorAll('.accordion-btn');
const accordionPanels = document.querySelectorAll('.accordion-panel');

accordionButtons.forEach((button, index) => {
  button.addEventListener('click', () => {
    const wasOpen = button.getAttribute('aria-expanded') === 'true';

    // 2. 먼저 전부 닫고
    accordionButtons.forEach((otherButton, i) => {
      otherButton.setAttribute('aria-expanded', false);
      accordionPanels[i].hidden = true;
    });

    // 누른 것이 닫혀 있었다면 그것만 열기 (열려 있었다면 전부 닫힌 채로 끝)
    if (!wasOpen) {
      button.setAttribute('aria-expanded', true);
      accordionPanels[index].hidden = false;
    }
  });
});
