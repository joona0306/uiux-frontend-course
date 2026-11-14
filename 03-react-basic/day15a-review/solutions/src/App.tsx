// React 복습 ① 기본 과제 + 도전 과제 정답 — 디자인 피드백 보드
import { useState } from 'react';
import FeedbackForm from './components/FeedbackForm.tsx';
import FeedbackItem from './components/FeedbackItem.tsx';
import type { Feedback, FeedbackFilter } from './types.ts';

// TODO 4-2. 거르기 버튼 이름들 — FeedbackFilter[] 라서 세 값 말고 다른 글자는 못 들어가요.
const filters: FeedbackFilter[] = ['전체', '미해결', '해결'];

function App() {
  // TODO 1. 피드백 목록은 폼(추가)·목록(체크·삭제)·요약(개수)이 함께 쓰니 공통 부모 App 이 가져요.
  //   useState<Feedback[]> — "Feedback 들의 배열". id 는 crypto.randomUUID()(글자)와 맞춰 글자로 써요.
  const [feedbacks, setFeedbacks] = useState<Feedback[]>([
    { id: '1', author: '민지', text: '버튼 글자와 배경의 대비가 낮아요.', resolved: false },
    { id: '2', author: '준호', text: '모바일에서 메뉴가 두 줄로 깨져요.', resolved: false },
    { id: '3', author: '서연', text: '카드 모서리를 12px로 맞춰 주세요.', resolved: true },
  ]);

  // TODO 2. 지금 고른 거르기 버튼. 보이는 목록(visibleFeedbacks)은 state 가 아니라 계산값이에요.
  //   useState<FeedbackFilter> — '전체' | '미해결' | '해결' 셋 중 하나만 될 수 있어요.
  const [selectedFilter, setSelectedFilter] = useState<FeedbackFilter>('전체');

  const visibleFeedbacks = feedbacks.filter((feedback) => {
    if (selectedFilter === '미해결') {
      return !feedback.resolved;
    }
    if (selectedFilter === '해결') {
      return feedback.resolved;
    }
    return true; // '전체'
  });

  const openCount = feedbacks.filter((feedback) => !feedback.resolved).length;

  // TODO 3. 추가·해결 토글·삭제 — 모두 "새 배열"을 만들어 set 함수에 넘겨요.
  function handleAdd(author: string, text: string) {
    const newFeedback = { id: crypto.randomUUID(), author, text, resolved: false };
    setFeedbacks([...feedbacks, newFeedback]);
  }

  function handleToggle(id: string) {
    setFeedbacks(
      feedbacks.map((feedback) =>
        feedback.id === id ? { ...feedback, resolved: !feedback.resolved } : feedback
      )
    );
  }

  function handleDelete(id: string) {
    setFeedbacks(feedbacks.filter((feedback) => feedback.id !== id));
  }

  // 도전 과제 ①: 글 고치기 — handleToggle 과 같은 모양(map)으로 text 만 바꾼 새 객체
  function handleEdit(id: string, text: string) {
    setFeedbacks(
      feedbacks.map((feedback) => (feedback.id === id ? { ...feedback, text } : feedback))
    );
  }

  // 도전 과제 ②: 고른 버튼마다 빈 목록 문구를 다르게
  let emptyText = '피드백이 없어요. 첫 피드백을 남겨 볼까요?';
  if (selectedFilter === '미해결') {
    emptyText = '남은 피드백이 없어요. 모두 해결했어요! 🎉';
  } else if (selectedFilter === '해결') {
    emptyText = '아직 해결한 피드백이 없어요.';
  }

  return (
    <div className="page">
      <h1>디자인 피드백 보드</h1>
      {/* TODO 4. 계산값을 그대로 보여 주기 */}
      <p className="summary">
        미해결 {openCount}개 / 전체 {feedbacks.length}개
      </p>

      <FeedbackForm onAdd={handleAdd} />

      {/* TODO 4. 고른 버튼에만 is-active (Day 14 카테고리 버튼과 같은 모양) */}
      <nav className="filters">
        {filters.map((filter) => (
          <button
            key={filter}
            className={filter === selectedFilter ? 'filter-btn is-active' : 'filter-btn'}
            type="button"
            onClick={() => setSelectedFilter(filter)}
          >
            {filter}
          </button>
        ))}
      </nav>

      <ul className="feedback-list">
        {visibleFeedbacks.map((feedback) => (
          <FeedbackItem
            key={feedback.id}
            feedback={feedback}
            onToggle={handleToggle}
            onDelete={handleDelete}
            onEdit={handleEdit}
          />
        ))}
      </ul>

      {visibleFeedbacks.length === 0 && <p className="empty">{emptyText}</p>}
    </div>
  );
}

export default App;
