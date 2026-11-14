// AI 가 만들어 준 코드 (초안) — 그대로 쓰면 안 돼요!
// 질문: "쇼핑 메모 목록을 TypeScript React 로 만들어 줘. 물건을 추가하고, 산 것을 체크할 수 있어야 해"
import { useState } from 'react';
import type { ChangeEvent } from 'react';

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

function ItemRow(props: any) {
  return (
    <li>
      <label>
        <input
          type="checkbox"
          checked={props.item.bought}
          onChange={() => props.onToggel(props.item.id)}
        />
        {props.item.name}
      </label>
    </li>
  );
}

function ShoppingDraft() {
  const [items, setItems] = useState(startItems);
  const [name, setName] = useState('');

  function handleSubmit(event: ChangeEvent<HTMLInputElement>) {
    event.preventDefault();
    if (name.trim() === '') {
      return;
    }
    setItems([...items, { id: Date.now(), name: name.trim(), bought: false }]);
    setName('');
  }

  function handleToggle(id: number) {
    const target = items.find((item) => item.id === id);
    if (target === undefined) {
      return;
    }
    target.bought = !target.bought;
    setItems(items);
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
          <ItemRow item={item} onToggle={handleToggle} />
        ))}
      </ul>
    </section>
  );
}

export default ShoppingDraft;
