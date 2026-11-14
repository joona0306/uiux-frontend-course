// ===== Step 4. 404 페이지 만들기 =====
// React Router 의 <Route path="*"> 자리 → Next.js 에서는 app/not-found.tsx 파일
import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="text-center">
      <p className="text-6xl font-bold text-brand">404</p>
      <h1 className="mt-4 text-2xl font-bold">페이지를 찾을 수 없어요</h1>
      <Link href="/" className="mt-8 inline-block rounded-full bg-brand px-5 py-2 text-white">
        홈으로 가기
      </Link>
    </section>
  );
}
