// ===== Step 5. 좋아요 토글 만들기 =====
// 참/거짓(불리언) state + ! (반대로) = 켜기/끄기 토글
import { useState } from 'react';

function LikeButton() {
  const [liked, setLiked] = useState(false);

  function handleClick() {
    setLiked(!liked);
  }

  return (
    <button
      className={liked ? 'like-btn is-liked' : 'like-btn'}
      type="button"
      onClick={handleClick}
    >
      {liked ? '♥' : '♡'} 좋아요 {liked ? 1 : 0}
    </button>
  );
}

export default LikeButton;
