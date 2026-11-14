// Day 07 도전 과제 정답 예시 — 공지사항 불러오기

const statusText = document.querySelector('.status-text');
const retryButton = document.querySelector('.retry-btn');
const noticeList = document.querySelector('.notice-list');

async function loadNotices() {
  // 3. 불러오는 동안의 화면 — 다시 시도할 때도 처음 상태로 돌려놔요
  statusText.hidden = false;
  statusText.textContent = '불러오는 중...';
  retryButton.hidden = true;

  try {
    const response = await fetch('./notices.json');
    if (!response.ok) {
      throw new Error(`불러오기 실패 (상태 코드 ${response.status})`);
    }
    const notices = await response.json();

    // 2. 다시 불러올 때 두 번 쌓이지 않게 먼저 비우기 (빈 글자라 innerHTML 이어도 안전)
    noticeList.innerHTML = '';
    const items = notices.map((notice) => {
      const item = document.createElement('li');
      item.textContent = `[${notice.date}] ${notice.title}`;
      return item;
    });
    noticeList.append(...items);

    statusText.hidden = true; // 다 불러왔으니 안내 숨기기
  } catch (error) {
    // 4. 실패 — 안내 문구 + 다시 시도 버튼
    console.error(error);
    statusText.textContent = '공지를 불러오지 못했어요.';
    retryButton.hidden = false;
  }
}

retryButton.addEventListener('click', () => {
  loadNotices();
});

loadNotices();
