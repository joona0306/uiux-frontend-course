// Day 21 도전 과제 정답 — 나만의 404 페이지
// app/not-found.tsx 는 "없는 주소" 일 때 보여 줄 화면을 정하는 특별한 파일이에요.
// layout.tsx 안쪽(children 자리)에 들어가므로 헤더·푸터는 그대로 보여요.
import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="text-center">
      <p className="text-6xl font-bold text-zinc-300">404</p>
      <h1 className="mt-4 text-2xl font-bold">페이지를 찾을 수 없어요</h1>
      <p className="mt-2 text-zinc-600">주소를 다시 확인해 주세요.</p>
      {/* 길을 잃은 사용자가 바로 돌아갈 수 있게 홈 링크를 둬요 */}
      <Link href="/" className="mt-8 inline-block rounded-full bg-zinc-900 px-5 py-2 text-white">
        홈으로 가기
      </Link>
    </section>
  );
}
