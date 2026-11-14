// Day 15 정답 — 방명록 (기본 과제 + 도전 과제)
// TODO 4. App 에서도 state 를 쓰니 useState import
import { useState } from 'react';
import GuestForm from './components/GuestForm.tsx';
import GuestItem from './components/GuestItem.tsx';
import type { Entry, EntryInput } from './types.ts';

function App() {
  // TODO 4. 목록은 폼(추가)과 목록(삭제·공감)이 함께 쓰니 공통 부모인 App 이 가져요. = state 끌어올리기
  //   도전 과제 3. 공감 수도 합계를 내야 하니 각 글 객체 안(likes)에 둬요.
  //   useState<Entry[]> — "Entry 들의 배열". 나중에 crypto.randomUUID()(글자) id 가 들어오니 id 는 글자예요.
  const [entries, setEntries] = useState<Entry[]>([
    { id: '1', name: '강사', message: '첫 방명록이에요. 반가워요!', likes: 0 },
  ]);

  // 도전 과제 4. 합계는 entries 로 계산 — reduce 는 배열을 값 하나로 줄여요(0 에서 시작해 likes 를 차례로 더하기).
  const totalLikes = entries.reduce((sum, entry) => sum + entry.likes, 0);

  function handleAdd(entry: EntryInput) {
    // TODO 5. push 로 고치지 않고 "새 배열"을 만들어 넘겨야 React 가 바뀐 걸 알아요.
    setEntries([...entries, { id: crypto.randomUUID(), ...entry, likes: 0 }]);
  }

  function handleDelete(id: string) {
    // TODO 6. 지우기 = 그 id 만 빼고 남기기
    setEntries(entries.filter((entry) => entry.id !== id));
  }

  function handleLike(id: string) {
    // 도전 과제 3. 바꾸기 = 그 id 만 새 객체로 바꾸고 나머지는 그대로
    setEntries(
      entries.map((entry) => (entry.id === id ? { ...entry, likes: entry.likes + 1 } : entry))
    );
  }

  return (
    <div className="page">
      <h1>방명록</h1>
      {/* TODO 6. 개수는 entries.length 로 계산 */}
      <p className="summary">
        지금까지 {entries.length}개의 글, 공감 {totalLikes}개
      </p>

      {/* 함수도 props 로 넘길 수 있어요. 자식이 부를 "연락 창구"예요. */}
      <GuestForm onAdd={handleAdd} />

      <ul className="guest-list">
        {entries.map((entry) => (
          <GuestItem key={entry.id} entry={entry} onLike={handleLike} onDelete={handleDelete} />
        ))}
      </ul>
    </div>
  );
}

export default App;
