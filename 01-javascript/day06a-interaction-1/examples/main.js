// JS 인터랙션 ① 따라 치기 완성본
// 막혔을 때 내 코드와 한 줄씩 비교하는 용도예요. 복사하지 말고 직접 쳐 보세요!
// (Step 1, 5, 9, 10 은 HTML 만 치는 단계라 index.html 에 있어요.)

// ===== Step 2. 메뉴 버튼으로 열고 닫기 =====
const menuButton = document.querySelector('.menu-btn');
const siteNav = document.querySelector('.site-nav');

menuButton.addEventListener('click', () => {
  const isOpen = siteNav.classList.toggle('is-open'); // 붙였으면 true, 뗐으면 false (Day 06)
  menuButton.setAttribute('aria-expanded', isOpen);   // true/false 가 글자 'true'/'false' 로 들어가요
  // ===== Step 3. 버튼 글자도 상태에 맞추기 =====
  menuButton.textContent = isOpen ? '닫기' : '메뉴';
});

// ===== Step 4. Esc 키로 메뉴 닫기 =====
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && siteNav.classList.contains('is-open')) {
    siteNav.classList.remove('is-open');
    menuButton.setAttribute('aria-expanded', false);
    menuButton.textContent = '메뉴';
    menuButton.focus(); // 키보드 사용자가 길을 잃지 않게, 메뉴를 연 버튼으로 돌아가요
  }
});

// ===== Step 6. 탭 하나를 고르는 함수 만들기 =====
const tabButtons = document.querySelectorAll('.tab-btn');
const tabPanels = document.querySelectorAll('.tab-panel');

function selectTab(index) {
  tabButtons.forEach((button, i) => {
    const isSelected = i === index;                  // 이 버튼이 고른 번호인가?
    button.setAttribute('aria-selected', isSelected); // 모양(CSS)도 이 값을 보고 바뀌어요
    button.tabIndex = isSelected ? 0 : -1;           // Tab 키는 고른 탭에만 멈춰요
    tabPanels[i].hidden = !isSelected;               // 같은 번호 내용만 보이기
  });
}

// ===== Step 7. 탭 클릭 연결하기 =====
tabButtons.forEach((button, index) => {
  button.addEventListener('click', () => {
    selectTab(index);
  });
});

// ===== Step 8. 방향키로 탭 옮기기 =====
tabButtons.forEach((button, index) => {
  button.addEventListener('keydown', (event) => {
    let nextIndex;
    if (event.key === 'ArrowRight') {
      nextIndex = (index + 1) % tabButtons.length; // 마지막(2)에서 → 0 으로 돌아가요
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + tabButtons.length) % tabButtons.length; // 처음(0)에서 ← 2 로
    } else {
      return; // 다른 키(Tab, Enter …)는 브라우저 기본 동작 그대로
    }
    selectTab(nextIndex);
    tabButtons[nextIndex].focus();
  });
});

// ===== Step 11. JS 아코디언 동작 붙이기 =====
const accordionButtons = document.querySelectorAll('.accordion-btn');
const accordionPanels = document.querySelectorAll('.accordion-panel');

accordionButtons.forEach((button, index) => {
  button.addEventListener('click', () => {
    // getAttribute 는 언제나 "글자"를 돌려줘요 → 'true' 와 비교
    const isOpen = button.getAttribute('aria-expanded') === 'true';
    button.setAttribute('aria-expanded', !isOpen); // 열려 있었으면 닫힘으로, 닫혀 있었으면 열림으로
    accordionPanels[index].hidden = isOpen;        // 열려 있었으면 숨기기
  });
});
