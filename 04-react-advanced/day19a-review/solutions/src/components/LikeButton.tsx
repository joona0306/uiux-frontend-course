// 하트 버튼 정답 — 목록 카드와 상세 페이지가 함께 써요. state 없음(데이터 주인은 App).
type LikeButtonProps = {
  liked: boolean;
  onToggle: () => void;
};

function LikeButton({ liked, onToggle }: LikeButtonProps) {
  // TODO 4. 배경 class 는 둘 중 "하나만" 골라요. bg-white/90 과 bg-red-100 을 같이 붙이면
  //   어느 쪽이 이길지 class 를 쓴 순서로 정해지지 않아요. (Tailwind 문서: 충돌하는 class 는 함께 쓰지 않기)
  const likeBgClass = liked ? 'bg-red-100' : 'bg-white/90';

  return (
    <button
      className={`size-9 cursor-pointer rounded-full text-lg text-red-500 shadow-sm transition hover:scale-110 ${likeBgClass}`}
      type="button"
      aria-label={liked ? '찜 취소' : '찜하기'}
      onClick={onToggle}
    >
      {liked ? '♥' : '♡'}
    </button>
  );
}

export default LikeButton;
