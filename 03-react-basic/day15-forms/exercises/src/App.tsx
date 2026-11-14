// Day 15 기본 과제 — 방명록
import GuestForm from './components/GuestForm.tsx';
import type { EntryInput } from './types.ts';

function App() {
  // TODO 4. 방명록 목록을 담을 entries state 를 만드세요.
  //   - 이 파일 맨 위에 useState import 와 Entry 타입 import 를 추가하세요.
  //     import { useState } from 'react';
  //     import type { Entry, EntryInput } from './types.ts';   ← 이미 있는 줄에 Entry 를 더해요
  //   - 처음 값: [{ id: '1', name: '강사', message: '첫 방명록이에요. 반가워요!' }]
  //   - "Entry 들의 배열"이라고 타입을 적어요: useState<Entry[]>([...])


  function handleAdd(entry: EntryInput) {
    // TODO 5. 받은 entry({ name, message })에 id 를 붙여 목록 "맨 끝"에 추가하세요.
    //   힌트: { id: crypto.randomUUID(), ...entry } 를 전개 연산자로 새 배열에 넣어 setEntries
    // ↓ 확인용 줄이에요. 폼(TODO 1~3)을 다 만들면 콘솔에 받은 값이 찍혀요. TODO 5 를 하면 지우세요.
    console.log('받은 글:', entry);
  }

  return (
    <div className="page">
      <h1>방명록</h1>
      {/* TODO 6. 아래 0 을 방명록 개수로 바꾸세요. */}
      <p className="summary">지금까지 0개의 글이 남겨졌어요.</p>

      <GuestForm onAdd={handleAdd} />

      <ul className="guest-list">
        {/* TODO 6 (이어서). entries 를 map 으로 그리세요. 한 개의 모양:
            <li className="guest-item">
              <div>
                <strong className="guest-name">이름</strong>
                <p className="guest-message">메시지</p>
              </div>
              <button className="delete-btn" type="button">삭제</button>
            </li>
            삭제 버튼을 누르면 그 글만 빠지게 하세요. (filter 로 id 가 다른 것만 남기기)
            삭제 함수는 handleDelete(id: string) 처럼 매개변수 타입을 적어요. */}
      </ul>
    </div>
  );
}

export default App;
