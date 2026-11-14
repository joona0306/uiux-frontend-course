// R02 품질 점검 연습 — 이 페이지에는 문제가 여러 개 숨어 있어요.
// README 의 순서(기기 모드 → Lighthouse → ESLint → HTML 검사)대로 찾아서 quality-checklist.md 에 적고 고치세요.

// 행사 시간 문구를 만드는 함수
function formatHours(open: any, close: any) {
  return `${open} ~ ${close}`;
}

export default function HomePage() {
  const maxSellers = 30;

  return (
    <section className="flex flex-col gap-lg">
      <h1 className="text-heading font-bold">이번 주 토요일, 공원 플리마켓</h1>

      <img src="/images/market.jpg" width={800} height={450} className="w-full rounded-lg" />

      <h3 className="text-title font-bold">이런 걸 팔아요</h3>
      <ul className="flex flex-col gap-sm text-body">
        <li>직접 만든 소품</li>
        <li>동네 빵집의 빵</li>
        <div className="text-caption">* 품목은 매주 달라요</div>
      </ul>

      <div className="flex w-[480px] gap-md rounded-lg border border-border bg-surface p-md">
        <div className="flex-1">
          <p className="text-label font-bold">장소</p>
          <p className="text-body text-gray-400">중앙공원 분수대 앞</p>
        </div>
        <div className="flex-1">
          <p className="text-label font-bold">시간</p>
          <p className="text-body text-gray-400">{formatHours('오전 10시', '오후 4시')}</p>
        </div>
      </div>

      <div className="flex gap-sm">
        <a href="/apply">
          <button type="button" className="rounded-md bg-primary px-md py-sm text-label font-bold text-on-primary">
            판매자 신청하기
          </button>
        </a>
        <button type="button" className="rounded-full border border-border p-sm">
          <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
            <path d="M10 17 3 10a4 4 0 0 1 7-5 4 4 0 0 1 7 5z" fill="currentColor" />
          </svg>
        </button>
      </div>
    </section>
  );
}
