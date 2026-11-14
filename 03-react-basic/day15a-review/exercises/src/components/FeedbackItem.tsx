// 피드백 한 줄 — state 없음. 데이터와 함수를 모두 props 로 받아요.
import type { Feedback } from '../types.ts';

type FeedbackItemProps = {
  feedback: Feedback;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
};

function FeedbackItem({ feedback, onToggle, onDelete }: FeedbackItemProps) {
  return (
    // TODO 6-1. 해결했으면(feedback.resolved 가 true) className 이 'feedback is-resolved',
    //   아니면 'feedback' 이 되게 바꾸세요.
    <li className="feedback">
      <div className="feedback-body">
        <span className="feedback-author">{feedback.author}</span>
        <p className="feedback-text">{feedback.text}</p>
      </div>
      <button className="small-btn" type="button" onClick={() => onToggle(feedback.id)}>
        {/* TODO 6-2. 해결했으면 '다시 열기', 아니면 '해결' 이 보이게 바꾸세요. */}
        해결
      </button>
      <button className="delete-btn" type="button" onClick={() => onDelete(feedback.id)}>
        삭제
      </button>
    </li>
  );
}

export default FeedbackItem;
