// Day 15 정답 — 방명록 입력 폼 (기본 과제 + 도전 과제 1~2)
import { useState } from 'react';
import type { ChangeEvent, SubmitEvent } from 'react';
import type { EntryInput } from '../types.ts';

const MAX_LENGTH = 100; // 도전 과제: 메시지 최대 글자 수

// onAdd = "EntryInput 하나를 받고, 돌려주는 값은 없는 함수"
type GuestFormProps = {
  onAdd: (entry: EntryInput) => void;
};

function GuestForm({ onAdd }: GuestFormProps) {
  // TODO 1. 입력 중인 글자는 폼에서만 쓰니까 폼 안의 state 로 충분해요.
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  // 도전 과제 1~2. 남은 글자와 "너무 긴가?"는 message 로 계산할 수 있으니 state 가 아니에요.
  const remaining = MAX_LENGTH - message.length;
  const isTooLong = remaining < 0;

  // TODO 2. 함수를 JSX 밖으로 뺐으니 event 타입을 직접 적어요. textarea 라서 HTMLTextAreaElement
  function handleMessageChange(event: ChangeEvent<HTMLTextAreaElement>) {
    setMessage(event.target.value);
  }

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    // TODO 3-①. 폼 제출의 기본 동작(페이지 새로고침)을 막아요. Day 06 과 같아요.
    event.preventDefault();
    // TODO 3-②. 빈칸만 친 경우도 막으려고 trim() 한 값으로 검사해요.
    const trimmedName = name.trim();
    const trimmedMessage = message.trim();
    if (trimmedName === '' || trimmedMessage === '' || isTooLong) {
      return;
    }
    // TODO 3-③. 목록은 App 이 가지고 있으니, 폼은 "이걸 추가해 줘"라고 알리기만 해요.
    onAdd({ name: trimmedName, message: trimmedMessage });
    // TODO 3-④. state 를 비우면 value 가 '' 가 되어 입력창도 비워져요.
    setName('');
    setMessage('');
  }

  return (
    <form className="guest-form" onSubmit={handleSubmit}>
      {/* TODO 2. value(보이는 값 = state) + onChange(칠 때마다 state 바꾸기) = 제어 컴포넌트
          JSX 안에 바로 쓴 화살표 함수라 event 타입은 TS 가 추론해요. */}
      <input
        className="guest-input"
        type="text"
        placeholder="이름"
        value={name}
        onChange={(event) => setName(event.target.value)}
      />
      {/* textarea 도 input 과 똑같이 value + onChange 로 제어해요 */}
      <textarea
        className="guest-textarea"
        placeholder="남길 말을 적어 주세요"
        value={message}
        onChange={handleMessageChange}
      />
      {/* 도전 과제 1. 남은 글자 — 100자를 넘으면 빨간색 */}
      <p className={isTooLong ? 'char-count is-over' : 'char-count'}>남은 글자 {remaining}자</p>
      {/* 도전 과제 2. disabled 에 참/거짓을 넘기면 버튼을 켜고 끌 수 있어요 */}
      <button className="btn" type="submit" disabled={isTooLong}>
        남기기
      </button>
    </form>
  );
}

export default GuestForm;
