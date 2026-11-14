// ===== Step 4. 입력 폼으로 추가하기 =====
// 입력 중인 글자(name, price)는 이 폼에서만 쓰니까 폼이 직접 가져요.
// 다 쓰면 부모가 준 onAdd 를 불러 "추가해 줘"라고 알려요.
import { useState } from 'react';
import type { SubmitEvent } from 'react';

// onAdd = "이름(글자)과 가격(숫자)을 받고, 돌려주는 값은 없는 함수"
type ItemFormProps = {
  onAdd: (name: string, price: number) => void;
};

function ItemForm({ onAdd }: ItemFormProps) {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = name.trim();
    if (trimmed === '' || price === '') {
      return;
    }
    // 입력창 값은 type="number" 여도 "글자"예요. 더하기 전에 숫자로 바꿔요.
    // (price 를 그대로 넘기면 onAdd 의 price: number 와 안 맞아서 npm run build 가 TS2345 로 알려 줘요)
    onAdd(trimmed, Number(price));
    setName('');
    setPrice('');
  }

  return (
    <form className="item-form" onSubmit={handleSubmit}>
      <input
        className="input"
        type="text"
        placeholder="살 것"
        value={name}
        onChange={(event) => setName(event.target.value)}
      />
      <input
        className="input input-price"
        type="number"
        placeholder="가격"
        value={price}
        onChange={(event) => setPrice(event.target.value)}
      />
      <button className="btn" type="submit">
        추가
      </button>
    </form>
  );
}

export default ItemForm;
