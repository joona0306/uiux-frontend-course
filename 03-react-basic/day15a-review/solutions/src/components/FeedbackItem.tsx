// 피드백 한 줄 정답 (기본 과제 TODO 6 + 도전 과제 ① 고치기)
import { useState } from 'react';
import type { Feedback } from '../types.ts';

// 도전 과제 ①: onEdit(id, 고친 글)을 더 받아요.
type FeedbackItemProps = {
  feedback: Feedback;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, text: string) => void;
};

function FeedbackItem({ feedback, onToggle, onDelete, onEdit }: FeedbackItemProps) {
  // 도전 과제 ①: "지금 고치는 중인가?"와 "고치는 중인 글"은 이 줄에서만 쓰니 여기 둬요.
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(feedback.text);

  function handleSave() {
    const trimmed = draft.trim();
    if (trimmed === '') {
      return;
    }
    onEdit(feedback.id, trimmed); // 실제 데이터는 주인(App)이 바꿔요
    setIsEditing(false);
  }

  return (
    // TODO 6. 해결했으면 is-resolved 를 더 붙여요 (Day 15 todo-item 과 같은 모양)
    <li className={feedback.resolved ? 'feedback is-resolved' : 'feedback'}>
      <div className="feedback-body">
        <span className="feedback-author">{feedback.author}</span>
        {/* 도전 과제 ①: 고치는 중이면 입력창, 아니면 글 — 삼항 연산자로 둘 중 하나 */}
        {isEditing ? (
          <input
            className="input input-text"
            type="text"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
          />
        ) : (
          <p className="feedback-text">{feedback.text}</p>
        )}
      </div>

      {isEditing ? (
        <button className="small-btn" type="button" onClick={handleSave}>
          저장
        </button>
      ) : (
        <button className="small-btn" type="button" onClick={() => setIsEditing(true)}>
          고치기
        </button>
      )}

      {/* TODO 6. 버튼 글자도 상태에 따라 바꿔요 */}
      <button className="small-btn" type="button" onClick={() => onToggle(feedback.id)}>
        {feedback.resolved ? '다시 열기' : '해결'}
      </button>
      <button className="delete-btn" type="button" onClick={() => onDelete(feedback.id)}>
        삭제
      </button>
    </li>
  );
}

export default FeedbackItem;
