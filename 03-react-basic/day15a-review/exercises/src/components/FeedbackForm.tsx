// 피드백 입력 폼 — 이름과 내용을 받아 부모(App)에게 넘겨요.
// TODO 5 를 채우세요. (5-1 → 5-2 → 5-3 순서)
import type { SubmitEvent } from 'react';

// onAdd = "이름(글자)과 내용(글자)을 받고, 돌려주는 값은 없는 함수"
type FeedbackFormProps = {
  onAdd: (author: string, text: string) => void;
};

function FeedbackForm({ onAdd }: FeedbackFormProps) {
  // TODO 5-1. author, text state 두 개를 만드세요. 처음 값은 둘 다 ''. (useState import 도 맨 위에)


  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    // TODO 5-2. ① 새로고침 막기 ② 둘 다 trim() 해서 하나라도 '' 이면 멈추기
    //   ③ onAdd(이름, 내용) 부르기 ④ 내용 입력창만 비우기 (이름은 그대로)
    console.log('제출', event.type, onAdd); // ← 다 채운 뒤 지우세요
  }

  return (
    <form className="feedback-form" onSubmit={handleSubmit}>
      {/* TODO 5-3. 두 입력창을 제어 컴포넌트로 만드세요. (value + onChange) */}
      <input className="input input-author" type="text" placeholder="이름" />
      <input className="input input-text" type="text" placeholder="피드백 내용" />
      <button className="btn" type="submit">
        남기기
      </button>
    </form>
  );
}

export default FeedbackForm;
