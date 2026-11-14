import Image from 'next/image';
import Link from 'next/link';

// R02 품질 점검 연습 — 정답. 고친 곳마다 "고침" 주석과 찾은 도구를 적었어요.
// 행사 시간 문구를 만드는 함수
// 고침 ⑩ any → string (ESLint @typescript-eslint/no-explicit-any). any 는 타입 검사를 꺼 버려요
function formatHours(open: string, close: string) {
  return `${open} ~ ${close}`;
}

// 고침 ⑪ 쓰지 않는 변수 maxSellers 를 지웠어요 (ESLint @typescript-eslint/no-unused-vars)
export default function HomePage() {
  return (
    <section className="flex flex-col gap-lg">
      <h1 className="text-heading font-bold">이번 주 토요일, 공원 플리마켓</h1>

      {/* 고침 ③ <img> → next/image (ESLint no-img-element), alt 추가 (ESLint jsx-a11y/alt-text, Lighthouse image-alt)
          첫 화면의 큰 사진이라 미루지 않고 먼저 받아요 (Lighthouse LCP request discovery) */}
      <Image
        src="/images/market.jpg"
        alt="천막 아래 가방과 인형을 파는 플리마켓"
        width={800}
        height={450}
        loading="eager"
        fetchPriority="high"
        sizes="(min-width: 1024px) 992px, 100vw"
        className="w-full rounded-lg"
      />

      {/* 고침 ④ h1 다음은 h2 (Lighthouse heading-order) — 글자 크기는 클래스로 정해요 */}
      <h2 className="text-title font-bold">이런 걸 팔아요</h2>
      {/* 고침 ⑤ <ul> 안에는 <li> 만 (Lighthouse list, W3C 검사기) → 안내 문장은 목록 밖으로 */}
      <ul className="flex flex-col gap-sm text-body">
        <li>직접 만든 소품</li>
        <li>동네 빵집의 빵</li>
      </ul>
      <p className="text-caption">* 품목은 매주 달라요</p>

      {/* 고침 ⑥ 고정 너비 w-[480px] → 320px 화면에서 가로 스크롤 (DevTools 기기 모드)
          폭은 부모를 따르고, 좁은 화면에서는 세로로 쌓았다가 sm 이상에서 가로로 */}
      <div className="flex flex-col gap-md rounded-lg border border-border bg-surface p-md sm:flex-row">
        <div className="flex-1">
          <p className="text-label font-bold">장소</p>
          {/* 고침 ⑦ text-gray-400 (대비 2.6) → 토큰 text-text-muted (Lighthouse color-contrast) */}
          <p className="text-body text-text-muted">중앙공원 분수대 앞</p>
        </div>
        <div className="flex-1">
          <p className="text-label font-bold">시간</p>
          <p className="text-body text-text-muted">{formatHours('오전 10시', '오후 4시')}</p>
        </div>
      </div>

      <div className="flex gap-sm">
        {/* 고침 ⑧ <a> 안에 <button> 금지 (W3C 검사기) → 링크 하나만. 내부 페이지라 next/link */}
        <Link
          href="/apply"
          className="rounded-md bg-primary px-md py-sm text-label font-bold text-on-primary hover:bg-primary-strong"
        >
          판매자 신청하기
        </Link>
        {/* 고침 ⑨ 글자 없는 아이콘 버튼에 이름 (Lighthouse button-name)
            크기도 44px 정도로 키워 누르기 쉽게 (Lighthouse target-size) */}
        <button
          type="button"
          aria-label="관심 행사로 저장"
          className="flex size-11 items-center justify-center rounded-full border border-border"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
            <path d="M10 17 3 10a4 4 0 0 1 7-5 4 4 0 0 1 7 5z" fill="currentColor" />
          </svg>
        </button>
      </div>
    </section>
  );
}
