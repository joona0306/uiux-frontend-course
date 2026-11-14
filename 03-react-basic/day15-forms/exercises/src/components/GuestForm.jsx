// Day 15 기본 과제 — 방명록 입력 폼
import { useState } from 'react';

function GuestForm({ onAdd }) {
  // TODO 1. 이름(name / setName)과 메시지(message / setMessage)를 담을 state 두 개를 만드세요. 처음 값은 둘 다 ''.


  function handleSubmit(event) {
    // TODO 3. ① 새로고침(기본 동작)을 막으세요.
    //         ② 이름이나 메시지가 빈칸이면(trim() 한 값이 '') return 으로 멈추세요.
    //         ③ onAdd({ name: ..., message: ... }) 로 부모에게 알리고(앞뒤 빈칸은 trim()으로 잘라서),
    //         ④ 두 입력창을 비우세요.

  }

  return (
    <form className="guest-form" onSubmit={handleSubmit}>
      {/* TODO 2. 두 입력창을 "제어 컴포넌트"로 만드세요. value 와 onChange 를 붙여요. */}
      <input className="guest-input" type="text" placeholder="이름" />
      <textarea className="guest-textarea" placeholder="남길 말을 적어 주세요" />
      <button className="btn" type="submit">
        남기기
      </button>
    </form>
  );
}

export default GuestForm;
