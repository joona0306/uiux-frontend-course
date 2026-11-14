// 피드백 입력 폼 정답
import { useState } from 'react';
import type { SubmitEvent } from 'react';

// onAdd = "이름(글자)과 내용(글자)을 받고, 돌려주는 값은 없는 함수"
type FeedbackFormProps = {
  onAdd: (author: string, text: string) => void;
};

function FeedbackForm({ onAdd }: FeedbackFormProps) {
  // TODO 5. 입력 중인 글자는 이 폼에서만 쓰니 폼이 가져요. 빈 글자 '' 로 시작(제어 입력창 규칙).
  const [author, setAuthor] = useState('');
  const [text, setText] = useState('');

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault(); // 폼 제출 = 새로고침 → 막기
    const trimmedAuthor = author.trim();
    const trimmedText = text.trim();
    if (trimmedAuthor === '' || trimmedText === '') {
      return; // 하나라도 비었으면 여기서 끝
    }
    onAdd(trimmedAuthor, trimmedText); // 부모(App)에게 "추가해 줘"
    setText(''); // 이름은 그대로 두고 글만 비워요 (같은 사람이 여러 개 쓰기 편하게)
  }

  return (
    <form className="feedback-form" onSubmit={handleSubmit}>
      <input
        className="input input-author"
        type="text"
        placeholder="이름"
        value={author}
        onChange={(event) => setAuthor(event.target.value)}
      />
      <input
        className="input input-text"
        type="text"
        placeholder="피드백 내용"
        value={text}
        onChange={(event) => setText(event.target.value)}
      />
      <button className="btn" type="submit">
        남기기
      </button>
    </form>
  );
}

export default FeedbackForm;
