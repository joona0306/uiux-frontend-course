// ===== Step 2. 목록 그리기 =====
// 메모 한 줄. 데이터(item)와 함수(onToggle, onDelete)를 모두 props 로 받아요.
import { formatPrice } from '../utils.ts';
import type { Item } from '../types.ts';

// ===== Step 3. 구매 체크와 삭제 =====
// Step 2 에서는 item 하나만 받다가, Step 3 에서 함수 두 개(onToggle, onDelete)를 더했어요.
type ItemRowProps = {
  item: Item;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
};

function ItemRow({ item, onToggle, onDelete }: ItemRowProps) {
  return (
    <li className={item.bought ? 'item is-bought' : 'item'}>
      {/* ===== Step 3. 구매 체크와 삭제 ===== */}
      <label className="item-label">
        <input type="checkbox" checked={item.bought} onChange={() => onToggle(item.id)} />
        <span className="item-name">{item.name}</span>
      </label>
      <span className="item-price">{formatPrice(item.price)}</span>
      <button className="delete-btn" type="button" onClick={() => onDelete(item.id)}>
        삭제
      </button>
    </li>
  );
}

export default ItemRow;
