// Day 25 기본 과제 — 같은 프로필 카드를 Tailwind 클래스로
// TODO 7. 아래 두 곳의 className="" 을 채우세요.
//   ① <article> : ProfileCard.module.css 의 .card 와 똑같이 (힌트: flex, items-center, gap-md, p-md, w-90, …)
//   ② 가운데 <div> : .info 와 똑같이 (힌트: flex, flex-col, gap-xs, flex-1)
function TailwindProfileCard() {
  return (
    <article className="">
      <div className="flex size-14 shrink-0 items-center justify-center rounded-full bg-primary-subtle text-title font-bold text-primary">
        민
      </div>
      <div className="">
        <h2 className="text-title font-bold">김민지</h2>
        <p className="text-body text-text-muted">UI 디자이너</p>
      </div>
      <button
        type="button"
        className="cursor-pointer rounded-md border border-primary bg-surface px-md py-sm text-label font-bold text-primary"
      >
        팔로우
      </button>
    </article>
  );
}

export default TailwindProfileCard;
