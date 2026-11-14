// React 복습 ① 기본 과제 — 디자인 피드백 보드
// TODO 주석은 지우지 말고, 그 아래 빈 줄에 코드를 쳐요. 번호 순서대로 하세요.
import FeedbackForm from './components/FeedbackForm.jsx';
import FeedbackItem from './components/FeedbackItem.jsx';

const filters = ['전체', '미해결', '해결'];

function App() {
  // TODO 1. 피드백 목록 feedbacks state 를 만드세요. (useState import 도 이 파일 맨 위에 추가)
  //   처음 값 3개:
  //   { id: 1, author: '민지', text: '버튼 글자와 배경의 대비가 낮아요.', resolved: false }
  //   { id: 2, author: '준호', text: '모바일에서 메뉴가 두 줄로 깨져요.', resolved: false }
  //   { id: 3, author: '서연', text: '카드 모서리를 12px로 맞춰 주세요.', resolved: true }


  // TODO 2. 지금 고른 거르기 버튼 selectedFilter state(처음 값 '전체')를 만들고,
  //   visibleFeedbacks 와 openCount 를 "계산"하세요. (state 로 만들지 않아요)
  //   - '미해결' 이면 resolved 가 false 인 것만, '해결' 이면 true 인 것만, '전체' 면 모두
  //   - openCount = resolved 가 false 인 피드백 개수
  const visibleFeedbacks = []; // ← 이 줄을 지우고 filter 로 계산하세요
  const openCount = 0; // ← 이 줄도 지우고 계산하세요


  // TODO 3. 세 함수의 안을 채우세요. 모두 새 배열을 만들어 setFeedbacks 에 넘겨요.
  //   handleAdd: id 는 crypto.randomUUID(), resolved 는 false 로 맨 끝에 추가 ([...] 전개)
  //   handleToggle: 그 id 만 resolved 를 뒤집은 새 객체 (map)
  //   handleDelete: 그 id 만 빼기 (filter)
  function handleAdd(author, text) {
    console.log('추가할 피드백:', author, text); // ← 다 채운 뒤 지우세요
  }

  function handleToggle(id) {
    console.log('해결 토글:', id); // ← 다 채운 뒤 지우세요
  }

  function handleDelete(id) {
    console.log('삭제:', id); // ← 다 채운 뒤 지우세요
  }

  return (
    <div className="page">
      <h1>디자인 피드백 보드</h1>
      <p className="summary">
        미해결 {openCount}개 / 전체 0개
        {/* TODO 4-1. 위의 "전체 0개" 의 0 을 피드백 전체 개수로 바꾸세요. */}
      </p>

      <FeedbackForm onAdd={handleAdd} />

      <nav className="filters">
        {/* TODO 4-2. filters 를 map 으로 버튼 3개로 그리세요. 한 개의 모양:
            <button className="filter-btn" type="button">전체</button>
            고른 버튼에만 'filter-btn is-active' 가 붙고, 누르면 selectedFilter 가 바뀌어야 해요. */}
      </nav>

      <ul className="feedback-list">
        {visibleFeedbacks.map((feedback) => (
          <FeedbackItem
            key={feedback.id}
            feedback={feedback}
            onToggle={handleToggle}
            onDelete={handleDelete}
          />
        ))}
      </ul>

      {visibleFeedbacks.length === 0 && <p className="empty">피드백이 없어요.</p>}
    </div>
  );
}

export default App;
