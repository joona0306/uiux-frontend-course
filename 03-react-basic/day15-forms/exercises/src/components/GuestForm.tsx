// Day 15 기본 과제 — 방명록 입력 폼
import type { SubmitEvent } from 'react';
import type { EntryInput } from '../types.ts';

// onAdd = "EntryInput 하나를 받고, 돌려주는 값은 없는 함수"
type GuestFormProps = {
  onAdd: (entry: EntryInput) => void;
};

function GuestForm({ onAdd }: GuestFormProps) {
  // TODO 1. 이름(name / setName)과 메시지(message / setMessage)를 담을 state 두 개를 만드세요. 처음 값은 둘 다 ''.
  //   이 파일 맨 위에 import { useState } from 'react'; 도 추가하세요.


  // TODO 2. (이어서 아래 return 안도 함께) 두 입력창을 "제어 컴포넌트"로 만드세요.
  //   - 이름 input: onChange 에 화살표 함수를 바로 써요. (event 타입은 TS 가 추론)
  //   - 메시지 textarea: 아래에 handleMessageChange 함수를 만들어 onChange={handleMessageChange} 로 연결해요.
  //     함수를 밖으로 뺐으니 event 타입을 직접 적어요: ChangeEvent<HTMLTextAreaElement>
  //     (맨 위 import type 줄에 ChangeEvent 를 더해요: import type { ChangeEvent, SubmitEvent } from 'react';)


  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    // TODO 3. ① 새로고침(기본 동작)을 막으세요.
    //         ② 이름이나 메시지가 빈칸이면(trim() 한 값이 '') return 으로 멈추세요.
    //         ③ onAdd({ name: ..., message: ... }) 로 부모에게 알리고(앞뒤 빈칸은 trim()으로 잘라서),
    //         ④ 두 입력창을 비우세요.
    // ↓ 임시 줄이에요. 쓰지 않는 변수(event, onAdd)가 있으면 npm run build 가 TS6133 오류를 내서 넣어 뒀어요.
    //   TODO 3 을 채우면 이 줄을 지우세요.
    console.log('제출!', event.type, typeof onAdd);
  }

  return (
    <form className="guest-form" onSubmit={handleSubmit}>
      {/* TODO 2. 두 입력창에 value 와 onChange 를 붙여요. */}
      <input className="guest-input" type="text" placeholder="이름" />
      <textarea className="guest-textarea" placeholder="남길 말을 적어 주세요" />
      <button className="btn" type="submit">
        남기기
      </button>
    </form>
  );
}

export default GuestForm;
