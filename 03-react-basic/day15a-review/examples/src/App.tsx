// React 복습 ① 작은 실습 완성본 — 쇼핑 메모
// 막히면 README 의 Step 번호와 같은 주석을 찾아 한 줄씩 비교하세요.
import { useState } from 'react';
import type { Item } from './types.ts';
import Summary from './components/Summary.tsx';
import ItemRow from './components/ItemRow.tsx';
import ItemForm from './components/ItemForm.tsx';

function App() {
  // ===== Step 1. 화면 뼈대와 Summary 컴포넌트 =====
  // items 는 목록·요약·폼이 모두 쓰니까 공통 부모(App)가 가져요. (Day 15 state 끌어올리기)
  // useState<Item[]> — "Item 들의 배열". id 는 crypto.randomUUID()(글자)와 맞춰 글자로 써요.
  const [items, setItems] = useState<Item[]>([
    { id: '1', name: '린넨 셔츠', price: 39000, bought: false },
    { id: '2', name: '캔버스 토트백', price: 29000, bought: true },
  ]);

  // 아직 안 산 것과 그 금액은 items 로 "계산"할 수 있으니 state 로 만들지 않아요.
  const leftItems = items.filter((item) => !item.bought);
  let leftTotal = 0;
  for (const item of leftItems) {
    leftTotal += item.price;
  }

  // ===== Step 3. 구매 체크와 삭제 =====
  // 배열 state 는 직접 고치지 않고 새 배열(map·filter)을 만들어 넘겨요.
  function handleToggle(id: string) {
    setItems(items.map((item) => (item.id === id ? { ...item, bought: !item.bought } : item)));
  }

  function handleDelete(id: string) {
    setItems(items.filter((item) => item.id !== id));
  }

  // ===== Step 4. 입력 폼으로 추가하기 =====
  // ItemForm 이 "이거 추가해 줘" 하고 이름과 가격을 넘겨주면, 주인(App)이 새 배열로 바꿔요.
  function handleAdd(name: string, price: number) {
    const newItem = { id: crypto.randomUUID(), name, price, bought: false };
    setItems([...items, newItem]);
  }

  return (
    <div className="page">
      {/* ===== Step 1. 화면 뼈대와 Summary 컴포넌트 ===== */}
      <h1>쇼핑 메모</h1>
      <Summary count={leftItems.length} total={leftTotal} />

      {/* ===== Step 4. 입력 폼으로 추가하기 ===== */}
      <ItemForm onAdd={handleAdd} />

      {/* ===== Step 2. 목록 그리기 ===== */}
      <ul className="item-list">
        {items.map((item) => (
          <ItemRow key={item.id} item={item} onToggle={handleToggle} onDelete={handleDelete} />
        ))}
      </ul>

      {/* ===== Step 5. 빈 목록과 완료 메시지 ===== */}
      {items.length === 0 && <p className="empty">메모가 비었어요. 살 것을 적어 볼까요?</p>}
      {items.length > 0 && leftItems.length === 0 && <p className="done-msg">다 샀어요! 🎉</p>}
    </div>
  );
}

export default App;
