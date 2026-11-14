// ===== Step 8. 같은 카드를 Tailwind로 =====
// ProductCard와 똑같은 Figma 시안을 Tailwind 클래스로 옮겼어요.
// bg-primary, p-lg, rounded-lg, text-title 은 tokens.css 의 @theme 에서 만들어진 클래스예요.
function TailwindCard() {
  return (
    <article className="flex w-80 flex-col gap-md rounded-lg border border-border bg-surface p-lg">
      <img
        className="block h-40 w-full rounded-md bg-background object-cover"
        src="/images/shirt.jpg"
        alt="린넨 셔츠 사진"
      />
      <span className="self-start rounded-full bg-primary-subtle px-sm py-xs text-caption font-bold text-primary">
        상의
      </span>
      <h2 className="text-title font-bold">린넨 셔츠</h2>
      <p className="text-body text-text-muted">가볍고 시원한 여름용 셔츠예요.</p>
      <div className="flex items-center gap-sm">
        <strong className="flex-1 text-title">39,000원</strong>
        <button
          type="button"
          className="cursor-pointer rounded-md border border-transparent bg-primary px-sm py-xs text-caption font-bold text-on-primary"
        >
          담기
        </button>
      </div>
    </article>
  );
}

export default TailwindCard;
