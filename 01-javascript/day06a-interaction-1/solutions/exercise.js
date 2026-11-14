// JS 인터랙션 ① 기본 과제 정답 예시

// TODO 1. classList.toggle 은 붙였으면 true, 뗐으면 false 를 돌려줘요.
//   그 값을 aria-expanded 에 그대로 넣으면 "화면 모양"과 "화면 읽기 프로그램이 듣는 상태"가 늘 같아요.
const menuButton = document.querySelector('.menu-btn');
const siteNav = document.querySelector('.site-nav');

menuButton.addEventListener('click', () => {
  const isOpen = siteNav.classList.toggle('is-open');
  menuButton.setAttribute('aria-expanded', isOpen);
  menuButton.textContent = isOpen ? '닫기' : '메뉴';
});

// TODO 2. 키보드 이벤트는 어디에 포커스가 있든 받도록 document 에 달아요.
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && siteNav.classList.contains('is-open')) {
    siteNav.classList.remove('is-open');
    menuButton.setAttribute('aria-expanded', false);
    menuButton.textContent = '메뉴';
    menuButton.focus(); // 닫은 뒤 키보드 위치를 메뉴 버튼으로 돌려줘요
  }
});

// TODO 3. "전부 끄고, 고른 것만 켜기"(Day 06)를 함수 하나로.
//   클릭·방향키 두 곳에서 같은 일을 하니까 함수로 묶어 두면 한 번만 쓰면 돼요.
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

// TODO 4. 버튼과 내용은 같은 번호끼리 짝
tabButtons.forEach((button, index) => {
  button.addEventListener('click', () => {
    selectTab(index);
  });
});

// TODO 5. % 로 "끝에서 처음으로" 돌아가요. (index - 1 + 개수) 는 0 에서 ← 를 눌러도 음수가 안 되게 하려고.
tabButtons.forEach((button, index) => {
  button.addEventListener('keydown', (event) => {
    let nextIndex;
    if (event.key === 'ArrowRight') {
      nextIndex = (index + 1) % tabButtons.length;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + tabButtons.length) % tabButtons.length;
    } else {
      return;
    }
    selectTab(nextIndex);
    tabButtons[nextIndex].focus();
  });
});

// TODO 6. getAttribute 는 글자를 돌려줘요. === true(불리언)로 비교하면 늘 false 라서 닫히지 않아요.
const accordionButtons = document.querySelectorAll('.accordion-btn');
const accordionPanels = document.querySelectorAll('.accordion-panel');

accordionButtons.forEach((button, index) => {
  button.addEventListener('click', () => {
    const isOpen = button.getAttribute('aria-expanded') === 'true';
    button.setAttribute('aria-expanded', !isOpen);
    accordionPanels[index].hidden = isOpen;
  });
});
