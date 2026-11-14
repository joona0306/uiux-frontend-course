// Day 23 도전 과제 정답 — 상태를 부모에게 맡긴 좋아요 버튼
// 상태(useState)는 ProductBrowser 로 옮겼어요. 그래도 onClick 이 있으니 'use client' 는 그대로 둬요.
'use client';

export default function LikeButton({ liked, onToggle }) {
  return (
    <button className="like-btn" type="button" aria-label="좋아요" onClick={onToggle}>
      {liked ? '♥' : '♡'}
    </button>
  );
}
