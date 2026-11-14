// Day 15 정답 — 방명록 한 줄 (도전 과제에서 컴포넌트로 나눔)
// state 가 없는 컴포넌트예요. 데이터(entry)와 할 일(onLike, onDelete)을 모두 부모에게서 받아요.
import type { Entry } from '../types.ts';

type GuestItemProps = {
  entry: Entry;
  onLike: (id: string) => void;
  onDelete: (id: string) => void;
};

function GuestItem({ entry, onLike, onDelete }: GuestItemProps) {
  return (
    <li className="guest-item">
      <div>
        <strong className="guest-name">{entry.name}</strong>
        <p className="guest-message">{entry.message}</p>
      </div>
      <div className="guest-actions">
        {/* 도전 과제 3. 공감 수는 App 의 entries 안에 있어요. 여기서는 "눌렸어요"만 알려요. */}
        <button className="like-btn" type="button" onClick={() => onLike(entry.id)}>
          ♡ {entry.likes}
        </button>
        <button className="delete-btn" type="button" onClick={() => onDelete(entry.id)}>
          삭제
        </button>
      </div>
    </li>
  );
}

export default GuestItem;
