// 하트 버튼 — 목록 카드(와 도전 과제의 상세 페이지)에서 써요. state 없음(데이터 주인은 App).

type LikeButtonProps = {
  liked: boolean;
  onToggle: () => void;
};

function LikeButton({ liked, onToggle }: LikeButtonProps) {
  // TODO 4. 찜했으면 'bg-red-100', 아니면 'bg-white/90' — 둘 중 "하나만" 고르는 likeBgClass 를 만들고,
  //   아래 className 끝의 bg-white/90 을 지운 뒤 그 자리에 ${likeBgClass} 를 넣으세요.
  //   (className 을 템플릿 리터럴 `...` 로 바꿔야 해요)

  return (
    <button
      className="size-9 cursor-pointer rounded-full text-lg text-red-500 shadow-sm transition hover:scale-110 bg-white/90"
      type="button"
      aria-label={liked ? '찜 취소' : '찜하기'}
      onClick={onToggle}
    >
      {liked ? '♥' : '♡'}
    </button>
  );
}

export default LikeButton;
