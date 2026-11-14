// AI 초안을 고친 정답 — 고친 줄마다 "고침 n" 표시를 달았어요. (정답.md 의 표와 같은 번호)
import { useState } from 'react';
import type { SubmitEvent } from 'react'; // 고침 4: 폼 제출 이벤트 타입

type Item = {
  id: number;
  name: string;
  bought: boolean;
};

const startItems: Item[] = [
  { id: 1, name: '린넨 셔츠', bought: false },
  { id: 2, name: '양말', bought: true },
  { id: 3, name: '에코백', bought: false },
];

// 고침 3: any 대신 props 타입을 적어요. 함수 이름도 약속한 onToggle 로 맞춰요.
type ItemRowProps = {
  item: Item;
  onToggle: (id: number) => void;
};

function ItemRow({ item, onToggle }: ItemRowProps) {
  return (
    <li>
      <label>
        <input type="checkbox" checked={item.bought} onChange={() => onToggle(item.id)} />
        {item.name}
      </label>
    </li>
  );
}

function ShoppingDraft() {
  const [items, setItems] = useState(startItems);
  const [name, setName] = useState('');

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) { // 고침 4
    event.preventDefault();
    if (name.trim() === '') {
      return;
    }
    setItems([...items, { id: Date.now(), name: name.trim(), bought: false }]);
    setName('');
  }

  function handleToggle(id: number) {
    // 고침 2: 원래 객체를 직접 바꾸지 않고 map 으로 새 배열을 만들어요
    setItems(items.map((item) => (item.id === id ? { ...item, bought: !item.bought } : item)));
  }

  const leftCount = items.filter((item) => !item.bought).length;

  return (
    <section>
      <p>아직 안 산 것 {leftCount}개</p>
      <form onSubmit={handleSubmit}>
        <input value={name} onChange={(event) => setName(event.target.value)} />
        <button type="submit">추가</button>
      </form>
      <ul>
        {items.map((item) => (
          <ItemRow key={item.id} item={item} onToggle={handleToggle} /> // 고침 1: key
        ))}
      </ul>
    </section>
  );
}

export default ShoppingDraft;
