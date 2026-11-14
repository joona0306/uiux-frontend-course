// Day 25 기본 과제 정답 — Tailwind 버전
// TODO 7. ① w-90 = 90 × 4px = 360px (Tailwind 숫자 한 칸은 4px)
//         ② flex-1 = Fill container
function TailwindProfileCard() {
  return (
    <article className="flex w-90 items-center gap-md rounded-lg border border-border bg-surface p-md">
      <div className="flex size-14 shrink-0 items-center justify-center rounded-full bg-primary-subtle text-title font-bold text-primary">
        민
      </div>
      <div className="flex flex-1 flex-col gap-xs">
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
